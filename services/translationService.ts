import { GoogleGenAI, Type } from "@google/genai";

const MAX_RETRIES = 3;
const BATCH_SIZE = 40; // Translate 40 strings at a time to keep prompt size manageable

export class TranslationService {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API_KEY is missing in environment variables.");
    }
    this.ai = new GoogleGenAI({ apiKey: apiKey || '' });
  }

  /**
   * Translates an array of strings to the target language.
   * Uses batching to respect token limits and improve performance.
   */
  async translateBatch(texts: string[], targetLanguage: string, onProgress: (progress: number) => void): Promise<string[]> {
    if (texts.length === 0) return [];

    const translatedTexts: string[] = new Array(texts.length).fill('');
    const batches = [];
    
    // Create batches preserving indices
    for (let i = 0; i < texts.length; i += BATCH_SIZE) {
      batches.push({
        startIndex: i,
        chunk: texts.slice(i, i + BATCH_SIZE)
      });
    }

    let completedBatches = 0;

    for (const batch of batches) {
      const { startIndex, chunk } = batch;
      
      try {
        const translations = await this.translateChunkWithRetry(chunk, targetLanguage);
        
        translations.forEach((trans, idx) => {
          if (startIndex + idx < translatedTexts.length) {
            translatedTexts[startIndex + idx] = trans;
          }
        });

      } catch (error) {
        console.error(`Failed to translate batch starting at ${startIndex}`, error);
        // Fallback: keep original text if translation fails completely for this batch
        chunk.forEach((text, idx) => {
           translatedTexts[startIndex + idx] = text;
        });
      }

      completedBatches++;
      onProgress(Math.floor((completedBatches / batches.length) * 100));
    }

    return translatedTexts;
  }

  private async translateChunkWithRetry(texts: string[], targetLanguage: string, attempt = 1): Promise<string[]> {
    try {
      return await this.translateChunk(texts, targetLanguage);
    } catch (error) {
      if (attempt < MAX_RETRIES) {
        // Exponential backoff
        await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
        return this.translateChunkWithRetry(texts, targetLanguage, attempt + 1);
      }
      throw error;
    }
  }

  private async translateChunk(texts: string[], targetLanguage: string): Promise<string[]> {
    // We map inputs to an object structure for robust JSON parsing
    const inputMap = texts.map((text, index) => ({ id: index, text }));
    
    const prompt = `
      You are a professional translator. 
      Your task is to translate the following texts into ${targetLanguage}.
      Detect the source language automatically.
      
      Input Format: A list of objects with 'id' and 'text'.
      Output Format: A JSON list of strings, where each string is the translated text, corresponding exactly to the order of the input.
      
      Important:
      1. Preserve all numbers, dates, and special formatting (like %s, placeholders).
      2. If a text does not need translation (e.g., a number or a proper noun), return it as is.
      3. Do NOT explain. Output JSON only.
    `;

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: prompt }] },
        { role: 'user', parts: [{ text: JSON.stringify(inputMap) }] }
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    const result = JSON.parse(jsonText) as string[];

    // Validate length. If mismatch, we might have lost alignment, which is bad.
    // However, with Structured Outputs (responseSchema), this is very rare.
    if (result.length !== texts.length) {
        console.warn("Translation length mismatch, attempting to align...");
        // If mismatch, pad or slice
        if (result.length < texts.length) {
            return [...result, ...texts.slice(result.length)];
        }
        return result.slice(0, texts.length);
    }

    return result;
  }
}