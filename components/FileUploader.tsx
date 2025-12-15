import React, { useRef, useState } from 'react';
import { UploadCloud, FileSpreadsheet, FileText, X } from 'lucide-react';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
  disabled?: boolean;
  accept: string;
  mode: 'excel' | 'word';
  texts: {
    dragDrop: string;
    support: string;
    selectAlert: string;
  };
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect, selectedFile, onClear, disabled, accept, mode, texts }) => {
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
      const ext = file.name.split('.').pop()?.toLowerCase();
      
      const allowed = accept.split(',').map(ex => ex.replace('.', '').trim());
      
      if (ext && allowed.includes(ext)) {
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

  // Color config based on mode
  const theme = mode === 'excel' ? 'indigo' : 'blue';
  
  // Icon based on mode
  const FileIcon = mode === 'excel' ? FileSpreadsheet : FileText;

  const bgClass = mode === 'excel' ? 'bg-indigo-50 border-indigo-200' : 'bg-blue-50 border-blue-200';
  const iconBgClass = mode === 'excel' ? 'bg-indigo-100' : 'bg-blue-100';
  const textClass = mode === 'excel' ? 'text-indigo-900' : 'text-blue-900';
  const iconColorClass = mode === 'excel' ? 'text-indigo-600' : 'text-blue-600';
  const dragClass = mode === 'excel' ? 'border-indigo-500 bg-indigo-50' : 'border-blue-500 bg-blue-50';

  if (selectedFile) {
    return (
      <div className={`w-full p-4 ${bgClass} border rounded-xl flex items-center justify-between shadow-sm animate-fade-in`}>
        <div className="flex items-center gap-3 overflow-hidden">
          <div className={`p-2 ${iconBgClass} rounded-lg`}>
            <FileIcon className={`w-6 h-6 ${iconColorClass}`} />
          </div>
          <div className="flex flex-col min-w-0">
            <span className={`text-sm font-medium ${textClass} truncate block`}>
              {selectedFile.name}
            </span>
            <span className={`text-xs ${mode === 'excel' ? 'text-indigo-500' : 'text-blue-500'}`}>
              {(selectedFile.size / 1024).toFixed(1)} KB
            </span>
          </div>
        </div>
        {!disabled && (
          <button 
            onClick={onClear}
            className={`p-1 rounded-full transition-colors ${
              mode === 'excel' 
              ? 'hover:bg-indigo-100 text-indigo-400 hover:text-indigo-600' 
              : 'hover:bg-blue-100 text-blue-400 hover:text-blue-600'
            }`}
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
          ? `${dragClass} scale-[1.02]` 
          : `border-gray-300 bg-white ${mode === 'excel' ? 'hover:border-indigo-400 hover:bg-gray-50' : 'hover:border-blue-400 hover:bg-gray-50'}`
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input 
        type="file" 
        ref={inputRef}
        onChange={handleInputChange} 
        className="hidden" 
        accept={accept}
        disabled={disabled}
      />
      <div className={`p-4 rounded-full mb-4 ${mode === 'excel' ? 'bg-indigo-50' : 'bg-blue-50'}`}>
        <UploadCloud className={`w-8 h-8 ${isDragging ? iconColorClass : (mode === 'excel' ? 'text-indigo-500' : 'text-blue-500')}`} />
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