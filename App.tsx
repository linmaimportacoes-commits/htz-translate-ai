import React, { useState, useCallback } from 'react';
import { FileUploader } from './components/FileUploader';
import { LanguageSelector } from './components/LanguageSelector';
import { ExcelService } from './services/excelService';
import { ProcessingState, ProcessingStatus } from './types';
import { Loader2, CheckCircle2, AlertCircle, Download, Wand2, Globe } from 'lucide-react';
import { translations, uiLanguages, getTargetLanguages } from './locales';

const excelService = new ExcelService();

export default function App() {
  const [uiLang, setUiLang] = useState('pt');
  const [file, setFile] = useState<File | null>(null);
  const [targetLang, setTargetLang] = useState('en'); // Default target to English since UI defaults to PT
  const [state, setState] = useState<ProcessingState>({
    status: ProcessingStatus.IDLE,
    progress: 0,
  });

  const t = translations[uiLang] || translations['pt'];

  const handleFileSelect = useCallback((selectedFile: File) => {
    setFile(selectedFile);
    setState({ status: ProcessingStatus.IDLE, progress: 0 });
  }, []);

  const handleClear = useCallback(() => {
    setFile(null);
    setState({ status: ProcessingStatus.IDLE, progress: 0 });
  }, []);

  const handleTranslate = async () => {
    if (!file) return;

    // Localized status messages to pass to service
    const statusMessages = {
      reading: t.readingFile,
      extracting: t.extractingText,
      translating: t.translating,
      rebuilding: t.rebuilding,
      completed: t.completed,
      errorEmpty: t.errorEmpty
    };

    setState({
      status: ProcessingStatus.PARSING,
      progress: 0,
      message: t.readingFile,
    });

    try {
      const translatedBlob = await excelService.processFile(
        file,
        targetLang,
        statusMessages,
        (message, progress) => {
          setState((prev) => ({
            ...prev,
            status: ProcessingStatus.TRANSLATING,
            message,
            progress,
          }));
        }
      );

      // Create download link
      const url = URL.createObjectURL(translatedBlob);
      const newFileName = `traduzido_${targetLang}_${file.name}`;

      setState({
        status: ProcessingStatus.COMPLETED,
        progress: 100,
        message: t.completed,
        downloadUrl: url,
        fileName: newFileName,
      });

    } catch (error: any) {
      console.error(error);
      setState({
        status: ProcessingStatus.ERROR,
        progress: 0,
        error: error.message || 'Ocorreu um erro desconhecido durante a tradução.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Wand2 className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 hidden sm:block">
              {t.appTitle}
            </h1>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 sm:hidden">
              HZT AI
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* UI Language Switcher */}
            <div className="relative group">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                <Globe className="w-4 h-4" />
                <span>{uiLanguages.find(l => l.code === uiLang)?.flag}</span>
                <span className="hidden sm:inline">{uiLanguages.find(l => l.code === uiLang)?.code.toUpperCase()}</span>
              </button>
              
              <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-1">
                {uiLanguages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => setUiLang(lang.code)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-md flex items-center gap-2 ${uiLang === lang.code ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <span>{lang.flag}</span>
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            {t.subtitle}
          </h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            {t.description}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-8 space-y-8">
            
            {/* Step 1: Upload */}
            <section>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs">1</span>
                {t.step1}
              </h3>
              <FileUploader 
                onFileSelect={handleFileSelect} 
                selectedFile={file} 
                onClear={handleClear}
                disabled={state.status === ProcessingStatus.PARSING || state.status === ProcessingStatus.TRANSLATING} 
                texts={t.upload}
              />
            </section>

            {/* Step 2: Config */}
            <section className={!file ? 'opacity-50 pointer-events-none filter grayscale transition-all' : 'transition-all'}>
               <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs">2</span>
                {t.step2}
              </h3>
              <div className="max-w-xs">
                <LanguageSelector 
                  label={t.targetLangLabel}
                  selected={targetLang} 
                  onChange={setTargetLang} 
                  disabled={state.status === ProcessingStatus.TRANSLATING}
                  languages={getTargetLanguages(uiLang)}
                />
              </div>
            </section>

            {/* Action Area */}
            <div className="pt-4 border-t border-gray-100 flex flex-col items-center">
              
              {/* Translate Button */}
              {state.status === ProcessingStatus.IDLE && (
                <button
                  onClick={handleTranslate}
                  disabled={!file}
                  className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-xl shadow-lg shadow-indigo-200 transition-all transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <Wand2 className="w-5 h-5" />
                  {t.translateBtn}
                </button>
              )}

              {/* Progress State */}
              {(state.status === ProcessingStatus.PARSING || state.status === ProcessingStatus.TRANSLATING) && (
                <div className="w-full max-w-md space-y-3">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                      {state.message}
                    </span>
                    <span className="font-semibold text-indigo-600">{state.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${state.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Error State */}
              {state.status === ProcessingStatus.ERROR && (
                <div className="w-full bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-red-800">{t.errorTitle}</h4>
                    <p className="text-sm text-red-600 mt-1">{state.error}</p>
                    <button 
                      onClick={() => setState({ status: ProcessingStatus.IDLE, progress: 0 })}
                      className="mt-3 text-xs font-semibold text-red-700 hover:text-red-900 underline"
                    >
                      {t.tryAgain}
                    </button>
                  </div>
                </div>
              )}

              {/* Success State */}
              {state.status === ProcessingStatus.COMPLETED && state.downloadUrl && (
                <div className="w-full bg-green-50 border border-green-200 rounded-xl p-6 text-center animate-fade-in">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="text-lg font-bold text-green-900 mb-1">{t.successTitle}</h4>
                  <p className="text-green-700 mb-6 text-sm">{t.successMsg}</p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={state.downloadUrl}
                      download={state.fileName}
                      className="w-full sm:w-auto px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg shadow-md shadow-green-100 transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      {t.downloadBtn}
                    </a>
                    <button
                      onClick={() => {
                        handleClear();
                      }}
                      className="w-full sm:w-auto px-6 py-2.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors"
                    >
                      {t.translateAnother}
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">
          {t.note}
        </p>

      </main>
    </div>
  );
}