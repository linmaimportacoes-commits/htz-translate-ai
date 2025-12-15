import JSZip from 'jszip';
import { TranslationService } from './translationService';
import { StatusMessages, AiModel } from '../types';

export class WordService {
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
    
    // 1. Read File and Unzip
    onStatusUpdate(messages.reading, 5);
    const arrayBuffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(arrayBuffer);

    // 2. Parse word/document.xml
    onStatusUpdate(messages.extracting, 10);
    const docFile = zip.file("word/document.xml");
    if (!docFile) {
        throw new Error("Formato de arquivo Word inválido (document.xml não encontrado).");
    }

    const xmlContent = await docFile.async("string");
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlContent, "text/xml");

    // 3. Extract Text Nodes (<w:t>)
    const textNodes = xmlDoc.getElementsByTagName("w:t");
    const uniqueStrings = new Set<string>();
    const nodesToTranslate: Element[] = [];

    // Traverse nodes to collect text
    for (let i = 0; i < textNodes.length; i++) {
        const node = textNodes[i];
        const text = node.textContent;
        if (text && text.trim().length > 0 && isNaN(Number(text.trim()))) {
             // We ignore pure numbers and empty whitespace
             uniqueStrings.add(text);
             nodesToTranslate.push(node);
        }
    }

    const textArray = Array.from(uniqueStrings);

    if (textArray.length === 0) {
        throw new Error(messages.errorEmpty);
    }

    // 4. Translate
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

    // 5. Rebuild XML
    onStatusUpdate(messages.rebuilding, 90);

    // Replace text in the XML document
    for (let i = 0; i < nodesToTranslate.length; i++) {
        const node = nodesToTranslate[i];
        const originalText = node.textContent;
        if (originalText && translationMap.has(originalText)) {
            const translatedText = translationMap.get(originalText);
            if (translatedText) {
                node.textContent = translatedText;
            }
        }
    }

    // Serialize XML back to string
    const serializer = new XMLSerializer();
    const newXmlContent = serializer.serializeToString(xmlDoc);

    // Update the zip file
    zip.file("word/document.xml", newXmlContent);

    // 6. Generate Blob
    const outBlob = await zip.generateAsync({
        type: "blob",
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    });

    onStatusUpdate(messages.completed, 100);

    return outBlob;
  }
}