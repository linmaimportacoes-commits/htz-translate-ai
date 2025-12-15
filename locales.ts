export const uiLanguages = [
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
];

export const translations: Record<string, any> = {
  pt: {
    appTitle: 'HZT Translate AI',
    subtitle: 'Tradução de Documentos com IA',
    description: 'Traduza planilhas Excel e documentos Word mantendo a formatação original. Escolha seu modo abaixo.',
    step1: 'Carregar Arquivo',
    step2: 'Configuração',
    targetLangLabel: 'Idioma de Destino',
    modelLabel: 'Modelo de IA',
    translateBtn: 'Traduzir Agora',
    readingFile: 'Lendo arquivo...',
    extractingText: 'Extraindo textos...',
    translating: 'Traduzindo',
    rebuilding: 'Reconstruindo arquivo...',
    completed: 'Concluído!',
    successTitle: 'Arquivo Pronto!',
    successMsg: 'Seu arquivo foi traduzido com sucesso.',
    downloadBtn: 'Baixar Arquivo',
    translateAnother: 'Traduzir Outro',
    errorTitle: 'Erro na tradução',
    tryAgain: 'Tentar novamente',
    note: 'Nota: A formatação original é preservada, mas pode haver variações de layout dependendo do tamanho do texto traduzido.',
    modeExcel: 'Modo Excel',
    modeWord: 'Modo Word',
    upload: {
      dragDrop: 'Clique para carregar ou arraste e solte',
      supportExcel: 'Suporta arquivos .xlsx e .xls',
      supportWord: 'Suporta arquivos .docx',
      selectAlert: 'Por favor, selecione um arquivo válido.'
    },
    errorEmpty: 'Não foi possível encontrar texto para traduzir neste arquivo.',
    langs: {
      pt: 'Português', en: 'Inglês', es: 'Espanhol', fr: 'Francês', de: 'Alemão',
      it: 'Italiano', zh: 'Chinês (Simplificado)', ja: 'Japonês', ru: 'Russo',
      ko: 'Coreano', hi: 'Hindi', ar: 'Árabe'
    },
    models: {
      gemini: 'Google Gemini 2.5 (Rápido)',
      deepseek: 'DeepSeek Chat (Preciso)'
    }
  },
  en: {
    appTitle: 'HZT Translate AI',
    subtitle: 'AI Document Translation',
    description: 'Translate Excel spreadsheets and Word documents while keeping original formatting. Choose your mode below.',
    step1: 'Upload File',
    step2: 'Configuration',
    targetLangLabel: 'Target Language',
    modelLabel: 'AI Model',
    translateBtn: 'Translate Now',
    readingFile: 'Reading file...',
    extractingText: 'Extracting text...',
    translating: 'Translating',
    rebuilding: 'Rebuilding file...',
    completed: 'Done!',
    successTitle: 'File Ready!',
    successMsg: 'Your file has been successfully translated.',
    downloadBtn: 'Download File',
    translateAnother: 'Translate Another',
    errorTitle: 'Translation Error',
    tryAgain: 'Try Again',
    note: 'Note: Original formatting is preserved, but layout variations may occur depending on translated text length.',
    modeExcel: 'Excel Mode',
    modeWord: 'Word Mode',
    upload: {
      dragDrop: 'Click to upload or drag and drop',
      supportExcel: 'Supports .xlsx and .xls files',
      supportWord: 'Supports .docx files',
      selectAlert: 'Please select a valid file.'
    },
    errorEmpty: 'Could not find any text to translate in this file.',
    langs: {
      pt: 'Portuguese', en: 'English', es: 'Spanish', fr: 'French', de: 'German',
      it: 'Italian', zh: 'Chinese (Simplified)', ja: 'Japanese', ru: 'Russian',
      ko: 'Korean', hi: 'Hindi', ar: 'Arabic'
    },
    models: {
      gemini: 'Google Gemini 2.5 (Fast)',
      deepseek: 'DeepSeek Chat (Accurate)'
    }
  },
  zh: {
    appTitle: 'HZT Translate AI',
    subtitle: 'AI 文档翻译',
    description: '翻译 Excel 电子表格和 Word 文档，同时保留原始格式。请在下方选择模式。',
    step1: '上传文件',
    step2: '配置',
    targetLangLabel: '目标语言',
    modelLabel: 'AI 模型',
    translateBtn: '立即翻译',
    readingFile: '读取文件中...',
    extractingText: '提取文本...',
    translating: '翻译中',
    rebuilding: '重建文件中...',
    completed: '完成！',
    successTitle: '文件就绪！',
    successMsg: '您的文件已成功翻译。',
    downloadBtn: '下载文件',
    translateAnother: '翻译另一个',
    errorTitle: '翻译错误',
    tryAgain: '重试',
    note: '注意：保留原始格式，但根据翻译文本的长度，可能会出现布局变化。',
    modeExcel: 'Excel 模式',
    modeWord: 'Word 模式',
    upload: {
      dragDrop: '点击上传或拖放',
      supportExcel: '支持 .xlsx 和 .xls 文件',
      supportWord: '支持 .docx 文件',
      selectAlert: '请选择有效的文件。'
    },
    errorEmpty: '在此文件中找不到任何可翻译的文本。',
    langs: {
      pt: '葡萄牙语', en: '英语', es: '西班牙语', fr: '法语', de: '德语',
      it: '意大利语', zh: '中文 (简体)', ja: '日语', ru: '俄语',
      ko: '韩语', hi: '印地语', ar: '阿拉伯语'
    },
    models: {
      gemini: 'Google Gemini 2.5 (快速)',
      deepseek: 'DeepSeek Chat (精准)'
    }
  },
  ru: {
    appTitle: 'HZT Translate AI',
    subtitle: 'ИИ Перевод Документов',
    description: 'Переводите таблицы Excel и документы Word, сохраняя исходное форматирование. Выберите режим ниже.',
    step1: 'Загрузить файл',
    step2: 'Настройки',
    targetLangLabel: 'Целевой язык',
    modelLabel: 'Модель ИИ',
    translateBtn: 'Перевести сейчас',
    readingFile: 'Чтение файла...',
    extractingText: 'Извлечение текста...',
    translating: 'Перевод',
    rebuilding: 'Сборка файла...',
    completed: 'Готово!',
    successTitle: 'Файл готов!',
    successMsg: 'Ваш файл был успешно переведен.',
    downloadBtn: 'Скачать файл',
    translateAnother: 'Перевести другой',
    errorTitle: 'Ошибка перевода',
    tryAgain: 'Попробовать снова',
    note: 'Примечание: Оригинальное форматирование сохраняется, но возможны изменения макета в зависимости от длины текста.',
    modeExcel: 'Режим Excel',
    modeWord: 'Режим Word',
    upload: {
      dragDrop: 'Нажмите для загрузки или перетащите',
      supportExcel: 'Поддерживает файлы .xlsx и .xls',
      supportWord: 'Поддерживает файлы .docx',
      selectAlert: 'Пожалуйста, выберите допустимый файл.'
    },
    errorEmpty: 'Не удалось найти текст для перевода в этом файле.',
    langs: {
      pt: 'Португальский', en: 'Английский', es: 'Испанский', fr: 'Французский', de: 'Немецкий',
      it: 'Итальянский', zh: 'Китайский (Упр.)', ja: 'Японский', ru: 'Русский',
      ko: 'Корейский', hi: 'Хинди', ar: 'Арабский'
    },
    models: {
      gemini: 'Google Gemini 2.5 (Быстрый)',
      deepseek: 'DeepSeek Chat (Точный)'
    }
  }
};

export const getTargetLanguages = (langCode: string) => {
  const t = translations[langCode] || translations['pt'];
  return [
    { code: 'pt', name: t.langs.pt },
    { code: 'en', name: t.langs.en },
    { code: 'es', name: t.langs.es },
    { code: 'fr', name: t.langs.fr },
    { code: 'de', name: t.langs.de },
    { code: 'it', name: t.langs.it },
    { code: 'zh', name: t.langs.zh },
    { code: 'ja', name: t.langs.ja },
    { code: 'ru', name: t.langs.ru },
    { code: 'ko', name: t.langs.ko },
    { code: 'hi', name: t.langs.hi },
    { code: 'ar', name: t.langs.ar },
  ];
};