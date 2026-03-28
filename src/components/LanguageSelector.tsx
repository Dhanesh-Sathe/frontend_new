import { ArrowRightIcon } from 'lucide-react';

interface LanguageSelectorProps {
  sourceLanguage: string;
  targetLanguage: string;
  onSourceChange: (language: string) => void;
  onTargetChange: (language: string) => void;
}

export function LanguageSelector({
  sourceLanguage,
  targetLanguage,
  onSourceChange,
  onTargetChange,
}: LanguageSelectorProps) {
  const languages = [
    { label: 'English', value: 'en-IN' },
    { label: 'Hindi', value: 'hi-IN' },
    { label: 'Marathi', value: 'mr-IN' },
    { label: 'Gujarati', value: 'gu-IN' },
    { label: 'Kannada', value: 'kn-IN' },
    { label: 'Tamil', value: 'ta-IN' },
    { label: 'Telugu', value: 'te-IN' },
    { label: 'Urdu', value: 'ur-IN' },
  ];

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4">
      {/* Source Language */}
      <div className="flex-1">
        <label
          htmlFor="sourceLanguage"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Source Language
        </label>
        <select
          id="sourceLanguage"
          value={sourceLanguage}
          onChange={(e) => onSourceChange(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
        >
          {languages.map((lang) => (
            <option key={`source-${lang.value}`} value={lang.value}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>

      {/* Arrow Icon */}
      <div className="flex items-center justify-center md:pt-6">
        <ArrowRightIcon className="h-5 w-5 text-gray-400" />
      </div>

      {/* Target Language */}
      <div className="flex-1">
        <label
          htmlFor="targetLanguage"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Target Language
        </label>
        <select
          id="targetLanguage"
          value={targetLanguage}
          onChange={(e) => onTargetChange(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
        >
          {languages.map((lang) => (
            <option key={`target-${lang.value}`} value={lang.value}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
