export const uiLanguages = [
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
];

export const translations: Record<string, any> = {
  pt: {
    appTitle: 'HZT Translate AI',
    subtitle: 'Traduza planilhas instantaneamente',
    description: 'Carregue seu arquivo Excel, escolha o idioma de destino e deixe nossa IA preservar a formatação enquanto traduz o conteúdo.',
    step1: 'Carregar Arquivo',
    step2: 'Configuração',
    targetLangLabel: 'Idioma de Destino',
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
    note: 'Nota: O processo de tradução utiliza o modelo Gemini 2.5 Flash. Arquivos muito grandes podem levar alguns minutos. A formatação original é preservada, mas a largura das colunas pode precisar de ajuste manual.',
    upload: {
      dragDrop: 'Clique para carregar ou arraste e solte',
      support: 'Suporta arquivos .xlsx e .xls',
      selectAlert: 'Por favor, selecione um arquivo Excel (.xlsx ou .xls)'
    },
    errorEmpty: 'Não foi possível encontrar texto para traduzir neste arquivo.',
    langs: {
      pt: 'Português', en: 'Inglês', es: 'Espanhol', fr: 'Francês', de: 'Alemão',
      it: 'Italiano', zh: 'Chinês (Simplificado)', ja: 'Japonês', ru: 'Russo',
      ko: 'Coreano', hi: 'Hindi', ar: 'Árabe'
    }
  },
  en: {
    appTitle: 'HZT Translate AI',
    subtitle: 'Translate Spreadsheets Instantly',
    description: 'Upload your Excel file, choose the target language, and let our AI preserve formatting while translating the content.',
    step1: 'Upload File',
    step2: 'Configuration',
    targetLangLabel: 'Target Language',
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
    note: 'Note: The translation process uses the Gemini 2.5 Flash model. Very large files may take a few minutes. Original formatting is preserved, but column widths may need manual adjustment.',
    upload: {
      dragDrop: 'Click to upload or drag and drop',
      support: 'Supports .xlsx and .xls files',
      selectAlert: 'Please select an Excel file (.xlsx or .xls)'
    },
    errorEmpty: 'Could not find any text to translate in this file.',
    langs: {
      pt: 'Portuguese', en: 'English', es: 'Spanish', fr: 'French', de: 'German',
      it: 'Italian', zh: 'Chinese (Simplified)', ja: 'Japanese', ru: 'Russian',
      ko: 'Korean', hi: 'Hindi', ar: 'Arabic'
    }
  },
  zh: {
    appTitle: 'HZT Translate AI',
    subtitle: '立即翻译电子表格',
    description: '上传您的 Excel 文件，选择目标语言，让我们的 AI 在翻译内容的同时保留格式。',
    step1: '上传文件',
    step2: '配置',
    targetLangLabel: '目标语言',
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
    note: '注意：翻译过程使用 Gemini 2.5 Flash 模型。非常大的文件可能需要几分钟。保留原始格式，但列宽可能需要手动调整。',
    upload: {
      dragDrop: '点击上传或拖放',
      support: '支持 .xlsx 和 .xls 文件',
      selectAlert: '请选择一个 Excel 文件 (.xlsx 或 .xls)'
    },
    errorEmpty: '在此文件中找不到任何可翻译的文本。',
    langs: {
      pt: '葡萄牙语', en: '英语', es: '西班牙语', fr: '法语', de: '德语',
      it: '意大利语', zh: '中文 (简体)', ja: '日语', ru: '俄语',
      ko: '韩语', hi: '印地语', ar: '阿拉伯语'
    }
  },
  ru: {
    appTitle: 'HZT Translate AI',
    subtitle: 'Мгновенный перевод таблиц',
    description: 'Загрузите файл Excel, выберите целевой язык, и наш ИИ переведет содержимое, сохранив форматирование.',
    step1: 'Загрузить файл',
    step2: 'Настройки',
    targetLangLabel: 'Целевой язык',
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
    note: 'Примечание: Процесс перевода использует модель Gemini 2.5 Flash. Очень большие файлы могут занять несколько минут. Оригинальное форматирование сохраняется, но ширина столбцов может потребовать ручной настройки.',
    upload: {
      dragDrop: 'Нажмите для загрузки или перетащите',
      support: 'Поддерживает файлы .xlsx и .xls',
      selectAlert: 'Пожалуйста, выберите файл Excel (.xlsx или .xls)'
    },
    errorEmpty: 'Не удалось найти текст для перевода в этом файле.',
    langs: {
      pt: 'Португальский', en: 'Английский', es: 'Испанский', fr: 'Французский', de: 'Немецкий',
      it: 'Итальянский', zh: 'Китайский (Упр.)', ja: 'Японский', ru: 'Русский',
      ko: 'Корейский', hi: 'Хинди', ar: 'Арабский'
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