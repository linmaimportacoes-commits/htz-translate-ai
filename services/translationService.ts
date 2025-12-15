import { GoogleGenAI, Type } from "@google/genai";
import { AiModel } from "../types";

const MAX_RETRIES = 3;
const BATCH_SIZE = 40; // Translate 40 strings at a time to keep prompt size manageable

// Fallback keys
const GOOGLE_KEY_FALLBACK = 'AIzaSyBlCwm1aw6EoaE-S8wGEoh5INN2fll0oRs';
const DEEPSEEK_KEY_FALLBACK = 'sk-9198c432cb9d47a1a414b6ba6ece62ef';
const DEEPSEEK_BASE_URL = 'https://api.deepseek.com';

export class TranslationService {
  private googleAi: GoogleGenAI | null = null;
  private deepseekKey: string | null = null;
  
  private hasGoogle: boolean = false;
  private hasDeepseek: boolean = false;
  
  private initError: string | null = null;

  constructor() {
    let envKey = '';
    try {
      if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
        envKey = process.env.API_KEY.trim();
      }
    } catch (e) {
      console.warn("Could not access process.env");
    }

    // 1. Configure based on Env Key (highest priority)
    if (envKey) {
      if (envKey.startsWith('AIza')) {
        this.googleAi = new GoogleGenAI({ apiKey: envKey });
        this.hasGoogle = true;
      } else if (envKey.startsWith('sk-')) {
        this.deepseekKey = envKey;
        this.hasDeepseek = true;
      }
    }

    // 2. Configure Fallbacks (if env didn't cover them)
    // If we haven't set up Google via Env, and we have a fallback, set it up
    if (!this.hasGoogle && GOOGLE_KEY_FALLBACK && GOOGLE_KEY_FALLBACK.startsWith('AIza')) {
      this.googleAi = new GoogleGenAI({ apiKey: GOOGLE_KEY_FALLBACK });
      this.hasGoogle = true;
    }

    // If we haven't set up Deepseek via Env, and we have a fallback, set it up
    if (!this.hasDeepseek && DEEPSEEK_KEY_FALLBACK && DEEPSEEK_KEY_FALLBACK.startsWith('sk-')) {
      this.deepseekKey = DEEPSEEK_KEY_FALLBACK;
      this.hasDeepseek = true;
    }

    if (!this.hasGoogle && !this.hasDeepseek) {
      this.initError = "Nenhuma chave API válida encontrada (Google ou Deepseek).";
    }
  }

  /**
   * Translates an array of strings to the target language.
   * Uses batching to respect token limits and improve performance.
   */
  async translateBatch(texts: string[], targetLanguage: string, model: AiModel, onProgress: (progress: number) => void): Promise<string[]> {
    if (this.initError) {
      throw new Error(this.initError);
    }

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
        const translations = await this.translateChunkWithRetry(chunk, targetLanguage, model);
        
        translations.forEach((trans, idx) => {
          if (startIndex + idx < translatedTexts.length) {
            translatedTexts[startIndex + idx] = trans;
          }
        });

      } catch (error: any) {
        console.error(`Failed to translate batch starting at ${startIndex}`, error);
        
        // Critical: If the very first batch fails, it's likely a configuration/auth error.
        if (completedBatches === 0) {
            const msg = error.message || '';
            if (msg.includes('401') || msg.includes('403') || msg.includes('API key')) {
                throw new Error(`Erro de autenticação (${model}): ${msg}. Verifique suas chaves.`);
            }
            throw error;
        }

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

  private async translateChunkWithRetry(texts: string[], targetLanguage: string, model: AiModel, attempt = 1): Promise<string[]> {
    try {
      return await this.translateChunk(texts, targetLanguage, model);
    } catch (error) {
      if (attempt < MAX_RETRIES) {
        // Exponential backoff
        await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
        return this.translateChunkWithRetry(texts, targetLanguage, model, attempt + 1);
      }
      throw error;
    }
  }

  private async translateChunk(texts: string[], targetLanguage: string, model: AiModel): Promise<string[]> {
    // Strategy: Use the selected model. If not configured, throw error.
    
    if (model === 'deepseek') {
        if (!this.hasDeepseek || !this.deepseekKey) {
            throw new Error("DeepSeek model selecionado, mas chave API DeepSeek não está configurada.");
        }
        return await this.callDeepseek(texts, targetLanguage);
    } 
    else {
        // Default to Gemini
        if (!this.hasGoogle || !this.googleAi) {
            throw new Error("Gemini model selecionado, mas chave API Google não está configurada.");
        }
        return await this.callGemini(texts, targetLanguage);
    }
  }

  private async callGemini(texts: string[], targetLanguage: string): Promise<string[]> {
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

    const response = await this.googleAi!.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { text: prompt },
          { text: JSON.stringify(inputMap) }
        ]
      },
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
    if (!jsonText) throw new Error("Empty response from Gemini");

    const result = JSON.parse(jsonText) as string[];
    return this.validateAndFixResult(result, texts);
  }

  private async callDeepseek(texts: string[], targetLanguage: string): Promise<string[]> {
    const inputMap = texts.map((text, index) => ({ id: index, text }));
    
    const prompt = `
      You are a professional translator. 
      Translate the texts in the JSON object provided into ${targetLanguage}.
      Detect source language automatically.
      
      Input: JSON list of objects {id, text}.
      Output: JSON object with a single key "translations" containing an array of strings (the translations).
      
      Rules:
      1. Order must match input exactly.
      2. Preserve formatting/numbers.
      3. Return ONLY JSON.
    `;

    const response = await fetch(`${DEEPSEEK_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.deepseekKey}`
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: "You are a helpful assistant that outputs JSON." },
          { role: "user", content: prompt + "\n\n" + JSON.stringify(inputMap) }
        ],
        stream: false,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Deepseek API Error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    
    if (!content) throw new Error("Empty response from Deepseek");

    let result: string[] = [];
    try {
      const parsed = JSON.parse(content);
      // We asked for { "translations": [...] }
      if (parsed.translations && Array.isArray(parsed.translations)) {
        result = parsed.translations;
      } else if (Array.isArray(parsed)) {
        result = parsed;
      } else {
        // Fallback: try to find any array in the object
        const values = Object.values(parsed);
        const arrayVal = values.find(v => Array.isArray(v));
        if (arrayVal) result = arrayVal as string[];
      }
    } catch (e) {
      throw new Error("Failed to parse Deepseek JSON output");
    }

    return this.validateAndFixResult(result, texts);
  }

  private validateAndFixResult(result: any[], originalTexts: string[]): string[] {
    if (!Array.isArray(result)) return originalTexts; // Fallback to original if completely broken

    // Validate length. If mismatch, we might have lost alignment.
    if (result.length !== originalTexts.length) {
        console.warn(`Translation length mismatch (Expected ${originalTexts.length}, got ${result.length}). Aligning...`);
        // If mismatch, pad or slice
        if (result.length < originalTexts.length) {
            return [...result, ...originalTexts.slice(result.length)];
        }
        return result.slice(0, originalTexts.length);
    }
    return result;
  }
}