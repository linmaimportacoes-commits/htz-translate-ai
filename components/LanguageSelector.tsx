import React from 'react';
import { ChevronDown, Languages } from 'lucide-react';

interface LanguageSelectorProps {
  selected: string;
  onChange: (code: string) => void;
  disabled?: boolean;
  label: string;
  languages: { code: string; name: string }[];
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selected, onChange, disabled, label, languages }) => {
  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
        <Languages className="w-4 h-4" />
        {label}
      </label>
      <div className="relative">
        <select
          value={selected}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="appearance-none block w-full pl-3 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg border shadow-sm bg-white disabled:bg-gray-100 disabled:text-gray-400 transition-colors cursor-pointer"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
};