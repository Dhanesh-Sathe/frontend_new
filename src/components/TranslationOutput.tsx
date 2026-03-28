import { useNavigate } from 'react-router-dom'
import {
  Loader2Icon,
  FileTextIcon,
  FileAudioIcon,
  DownloadIcon,
} from 'lucide-react'
interface TranslationOutputProps {
  content: string
  isLoading: boolean
  fileType: 'text' | 'audio' | null
  sourceLanguage?: string
  targetLanguage?: string
  fileName?: string
}
export function TranslationOutput({
  content,
  isLoading,
  fileType,
  sourceLanguage = '',
  targetLanguage = '',
  fileName = '',
}: TranslationOutputProps) {
  const navigate = useNavigate()
  if (!isLoading && !content) {
    return null
  }
  const handleDownload = () => {
    navigate('/download', {
      state: {
        translatedContent: content,
        fileType,
        sourceLanguage,
        targetLanguage,
        fileName,
      },
    })
  }
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Translation Result
      </h2>
      {isLoading ? (
        <div className="flex flex-col items-center py-8">
          <Loader2Icon className="h-10 w-10 text-indigo-500 animate-spin" />
          <p className="mt-4 text-gray-600">Processing your file...</p>
        </div>
      ) : (
        <div className="border rounded-md p-4">
          <div className="flex items-start">
            {fileType === 'text' ? (
              <FileTextIcon className="h-6 w-6 text-indigo-500 mr-3 mt-1" />
            ) : (
              <FileAudioIcon className="h-6 w-6 text-indigo-500 mr-3 mt-1" />
            )}
            <div>
              <p className="text-gray-800">{content}</p>
              {fileType === 'audio' && (
                <div className="mt-4">
                  <p className="text-sm text-gray-500 mb-2">Audio preview:</p>
                  <div className="h-12 bg-gray-100 rounded-md flex items-center justify-center">
                    <p className="text-gray-500 text-sm">
                      Audio player would appear here
                    </p>
                  </div>
                </div>
              )}
              <div className="mt-4 flex space-x-3">
                <button
                  onClick={() => {
                    // Copy text functionality
                    if (fileType === 'text') {
                      navigator.clipboard.writeText(content)
                    }
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                >
                  {fileType === 'text' ? 'Copy Text' : 'Play Audio'}
                </button>
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors flex items-center"
                >
                  <DownloadIcon className="h-4 w-4 mr-2" />
                  Download Options
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
