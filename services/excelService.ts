import * as XLSX from 'xlsx';
import { TranslationService } from './translationService';
import { StatusMessages, AiModel } from '../types';

export class ExcelService {
  private translationService: TranslationService;

  constructor() {
    this.translationService = new TranslationService();
  }

  async processFile(
    file: File, 
    targetLanguage: string,
    model: AiModel,
    messages: StatusMessages,
    onStatusUpdate: (status: string, progress: number) => void
  ): Promise<Blob> {
    // 1. Read File
    onStatusUpdate(messages.reading, 5);
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });

    // 2. Extract unique strings
    onStatusUpdate(messages.extracting, 10);
    const uniqueStrings = new Set<string>();
    const cellMap: { sheetName: string; address: string; original: string }[] = [];

    workbook.SheetNames.forEach(sheetName => {
      const sheet = workbook.Sheets[sheetName];
      // Get range
      const range = XLSX.utils.decode_range(sheet['!ref'] || 'A1');
      
      for (let R = range.s.r; R <= range.e.r; ++R) {
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
          const cell = sheet[cellAddress];

          // Only translate strings
          if (cell && cell.t === 's' && cell.v && typeof cell.v === 'string') {
            const val = cell.v.trim();
            if (val.length > 0 && isNaN(Number(val))) { // Skip pure numbers formatted as text
               uniqueStrings.add(val);
               cellMap.push({ sheetName, address: cellAddress, original: val });
            }
          }
        }
      }
    });

    const textArray = Array.from(uniqueStrings);
    
    if (textArray.length === 0) {
        throw new Error(messages.errorEmpty);
    }

    // 3. Translate
    onStatusUpdate(`${messages.translating} (${textArray.length})...`, 20);
    
    const translations = await this.translationService.translateBatch(
      textArray, 
      targetLanguage,
      model,
      (progress) => {
        // Map 0-100 translation progress to 20-90 overall progress
        const overall = 20 + Math.floor((progress * 0.7));
        onStatusUpdate(`${messages.translating}... ${progress}%`, overall);
      }
    );

    // Create a lookup map
    const translationMap = new Map<string, string>();
    textArray.forEach((original, index) => {
      translationMap.set(original, translations[index]);
    });

    // 4. Rebuild Excel
    onStatusUpdate(messages.rebuilding, 90);
    
    cellMap.forEach(({ sheetName, address, original }) => {
      const translated = translationMap.get(original);
      if (translated) {
        const sheet = workbook.Sheets[sheetName];
        if (sheet[address]) {
          sheet[address].v = translated; // Update value
          // If the cell was not strictly string type before (unlikely given our check), ensure it is now
          sheet[address].t = 's'; 
        }
      }
    });

    // 5. Write to buffer
    const outBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    
    onStatusUpdate(messages.completed, 100);
    
    return new Blob([outBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
}