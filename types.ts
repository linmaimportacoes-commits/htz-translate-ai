export type AiModel = 'gemini' | 'deepseek';

export interface TranslationConfig {
  targetLanguage: string;
  model: AiModel;
}

export enum ProcessingStatus {
  IDLE = 'IDLE',
  PARSING = 'PARSING',
  TRANSLATING = 'TRANSLATING',
  REBUILDING = 'REBUILDING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export interface ProcessingState {
  status: ProcessingStatus;
  progress: number; // 0 to 100
  message?: string;
  downloadUrl?: string;
  fileName?: string;
  error?: string;
}

export interface StatusMessages {
  reading: string;
  extracting: string;
  translating: string;
  rebuilding: string;
  completed: string;
  errorEmpty: string;
}