import React, { useRef, useState } from 'react';
import { UploadCloud, FileSpreadsheet, X } from 'lucide-react';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
  disabled?: boolean;
  texts: {
    dragDrop: string;
    support: string;
    selectAlert: string;
  };
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect, selectedFile, onClear, disabled, texts }) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
        onFileSelect(file);
      } else {
        alert(texts.selectAlert);
      }
    }
  };

  const handleClick = () => {
    if (!disabled && inputRef.current) {
      inputRef.current.click();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  if (selectedFile) {
    return (
      <div className="w-full p-4 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center justify-between shadow-sm animate-fade-in">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <FileSpreadsheet className="w-6 h-6 text-indigo-600" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-medium text-indigo-900 truncate block">
              {selectedFile.name}
            </span>
            <span className="text-xs text-indigo-500">
              {(selectedFile.size / 1024).toFixed(1)} KB
            </span>
          </div>
        </div>
        {!disabled && (
          <button 
            onClick={onClear}
            className="p-1 hover:bg-indigo-100 rounded-full text-indigo-400 hover:text-indigo-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        w-full p-8 border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300
        ${isDragging 
          ? 'border-indigo-500 bg-indigo-50 scale-[1.02]' 
          : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-50 bg-white'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input 
        type="file" 
        ref={inputRef}
        onChange={handleInputChange} 
        className="hidden" 
        accept=".xlsx,.xls"
        disabled={disabled}
      />
      <div className="p-4 bg-indigo-50 rounded-full mb-4">
        <UploadCloud className={`w-8 h-8 ${isDragging ? 'text-indigo-600' : 'text-indigo-500'}`} />
      </div>
      <p className="text-sm font-medium text-gray-700 mb-1">
        {texts.dragDrop}
      </p>
      <p className="text-xs text-gray-500">
        {texts.support}
      </p>
    </div>
  );
};