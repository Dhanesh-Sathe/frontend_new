import { useState } from 'react'
import { Header } from './components/Header'
import { FileUpload } from './components/FlieUpload'
import { LanguageSelector } from './components/LanguageSelector'
import { TranslationOutput } from './components/TranslationOutput'
import { Footer } from './components/Footer'

const API_BASE = 'https://pdf-extractor-backend-hxu9.onrender.com'


export function App() {
  const [sourceLanguage, setSourceLanguage] = useState<string>('en-IN')
  const [targetLanguage, setTargetLanguage] = useState<string>('hi-IN')
  const [translatedContent, setTranslatedContent] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [fileType, setFileType] = useState<'text' | 'audio' | null>(null)
  const [fileName, setFileName] = useState<string>('')
  const [error, setError] = useState<string>('')

  const translateViaApi = async (text: string) => {
    const payload = {
      text,
      source_language: sourceLanguage,
      target_language: targetLanguage,
    }

    const response = await fetch(`${API_BASE}/translate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const err = await response.json().catch(() => null)
      throw new Error(err?.detail || 'Translate API failed')
    }

    const data = await response.json()
    if (!data.translated_text) {
      throw new Error('No translated_text in API response')
    }
    return data.translated_text as string
  }

  const extractPdfText = async (file: File) => {
    const form = new FormData()
    form.append('file', file)
    form.append('target_language', targetLanguage.split('-')[0])

    const response = await fetch(`${API_BASE}/extract`, {
      method: 'POST',
      body: form,
    })

    if (!response.ok) {
      const err = await response.json().catch(() => null)
      throw new Error(err?.detail || 'Extract API failed')
    }

    const data = await response.json()
    return data.text as string
  }

  const handleFileUpload = async (file: File, type: 'text' | 'audio') => {
    setIsLoading(true)
    setError('')
    setFileType(type)
    setFileName(file.name)

    try {
      if (type === 'audio') {
        setTranslatedContent(
          'Audio file uploaded. Use Download → Audio option to generate MP3 from translated text.'
        )
      } else {
        let textToTranslate = ''
        const lower = file.name.toLowerCase()

        if (lower.endsWith('.pdf')) {
          textToTranslate = await extractPdfText(file)
        } else {
          textToTranslate = await file.text()
        }

        if (!textToTranslate.trim()) {
          throw new Error('No text to translate in the uploaded file')
        }

        const result = await translateViaApi(textToTranslate)
        setTranslatedContent(result)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error during translation')
      setTranslatedContent('')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Translate Your Content
            </h2>
            <LanguageSelector
              sourceLanguage={sourceLanguage}
              targetLanguage={targetLanguage}
              onSourceChange={setSourceLanguage}
              onTargetChange={setTargetLanguage}
            />
            <FileUpload onFileUpload={handleFileUpload} />
            {error && (
              <div className="mt-4 text-sm text-red-600 bg-red-50 p-2 rounded">
                {error}
              </div>
            )}
          </div>

          <TranslationOutput
            content={translatedContent}
            isLoading={isLoading}
            fileType={fileType}
            sourceLanguage={sourceLanguage}
            targetLanguage={targetLanguage}
            fileName={fileName}
          />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
