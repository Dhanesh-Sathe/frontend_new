import { useNavigate } from 'react-router-dom'
import {
  Loader2Icon,
  FileTextIcon,
  DownloadIcon,
} from 'lucide-react'
interface TranslationOutputProps {
  content: string
  isLoading: boolean
  fileType: 'text' | null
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
            <FileTextIcon className="h-6 w-6 text-indigo-500 mr-3 mt-1" />
            <div>
              <p className="text-gray-800">{content}</p>
              <div className="mt-4 flex space-x-3">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(content)
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Copy Text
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
