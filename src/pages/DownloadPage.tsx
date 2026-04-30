import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FileTextIcon,
  FileIcon,
  FileAudioIcon,
  ArrowLeftIcon,
  CheckIcon,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import jsPDF from 'jspdf';

const getLanguageName = (code: string): string => {
  const languageMap: Record<string, string> = {
    'en-IN': 'English',
    'hi-IN': 'Hindi',
    'mr-IN': 'Marathi',
    'gu-IN': 'Gujarati',
    'kn-IN': 'Kannada',
    'ta-IN': 'Tamil',
    'te-IN': 'Telugu',
    'ur-IN': 'Urdu',
  };
  return languageMap[code] || code;
};

export function DownloadPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { translatedContent, sourceLanguage, targetLanguage, fileName } =
    location.state || {};

  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  if (!translatedContent) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-16 flex flex-col items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              No translation data available
            </h2>
            <p className="text-gray-600 mb-6">
              Please translate content before attempting to download.
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors flex items-center"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-2" />
              Back to Translation
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const API_BASE = 'https://pdf-extractor-backend-hxu9.onrender.com'

  const handleDownload = async (format: string) => {
    setSelectedFormat(format);
    setDownloading(true);

    try {
      if (format === 'text') {
        const blob = new Blob([translatedContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${fileName || 'translated'}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else if (format === 'pdf') {
        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const margin = 20;
        const maxWidth = pageWidth - 2 * margin;

        // Title
        doc.setFontSize(16);
        doc.text('Translation Document', margin, margin);

        // Metadata
        doc.setFontSize(10);
        doc.text(`From: ${getLanguageName(sourceLanguage)}`, margin, margin + 10);
        doc.text(`To: ${getLanguageName(targetLanguage)}`, margin, margin + 15);
        doc.text(`Original file: ${fileName || 'N/A'}`, margin, margin + 20);

        // Translated Content
        doc.setFontSize(12);
        const lines = doc.splitTextToSize(translatedContent, maxWidth);
        let yPosition = margin + 35;
        lines.forEach((line: string) => {
          if (yPosition > pageHeight - margin) {
            doc.addPage();
            yPosition = margin;
          }
          doc.text(line, margin, yPosition);
          yPosition += 7;
        });

        doc.save(`${fileName || 'translated'}.pdf`);
      } else if (format === 'audio') {
        const ttsPayload = {
          text: translatedContent,
          target_language: targetLanguage,
          speaker: 'shubh',
        };

        const response = await fetch(`${API_BASE}/tts`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(ttsPayload),
        });

        if (!response.ok) {
          const err = await response.json().catch(() => null);
          throw new Error(err?.detail || 'TTS API failed');
        }

        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        const a = document.createElement('a');
        a.href = audioUrl;
        a.download = `${fileName || 'translated'}.mp3`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(audioUrl);
      }

      setDownloadComplete(true);
    } catch (err) {
      console.error('Download error:', err);
      setDownloadComplete(false);
      alert(err instanceof Error ? err.message : 'Download failed');
    } finally {
      setDownloading(false);
      setTimeout(() => {
        setDownloadComplete(false);
      }, 2000);
    }
  };

  const formatOptions = [
    {
      id: 'text',
      name: 'Text File (.txt)',
      icon: <FileTextIcon className="h-8 w-8" />,
      description: 'Simple text file that can be opened in any text editor.',
    },
    {
      id: 'pdf',
      name: 'PDF Document (.pdf)',
      icon: <FileIcon className="h-8 w-8" />,
      description: 'Professional format that preserves layout and design.',
    },
    {
      id: 'audio',
      name: 'Audio File (.mp3)',
      icon: <FileAudioIcon className="h-8 w-8" />,
      description: 'Listen to your translated content on any device.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="mb-6 px-3 py-1 text-gray-600 hover:text-indigo-600 transition-colors flex items-center"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-1" />
            Back to Translation
          </button>

          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              Download Translation
            </h2>
            <p className="text-gray-600 mb-6">
              Your content has been translated from <b>{getLanguageName(sourceLanguage)}</b> to{' '}
              <b>{getLanguageName(targetLanguage)}</b>. Select your preferred download format below.
            </p>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">
                Download Format
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {formatOptions.map((format) => (
                  <div
                    key={format.id}
                    onClick={() => handleDownload(format.id)}
                    className={`border rounded-lg p-4 cursor-pointer transition-all hover:border-indigo-400 hover:shadow-md ${
                      selectedFormat === format.id
                        ? 'border-indigo-500 bg-indigo-50 shadow-md'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-indigo-600">{format.icon}</div>
                      {selectedFormat === format.id && downloading && (
                        <div className="h-5 w-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                      )}
                      {selectedFormat === format.id && downloadComplete && (
                        <CheckIcon className="h-5 w-5 text-green-500" />
                      )}
                    </div>
                    <h4 className="font-medium text-gray-800">{format.name}</h4>
                    <p className="text-sm text-gray-500 mt-1">
                      {format.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-gray-50 border border-gray-200 rounded-md p-4">
              <h3 className="text-md font-medium text-gray-800 mb-2">
                Translation Preview
              </h3>
              <div className="max-h-32 overflow-y-auto bg-white border border-gray-200 rounded p-3 text-gray-700">
                {translatedContent}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
