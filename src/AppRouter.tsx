import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { App } from './App'
import { DownloadPage } from './pages/DownloadPage'
export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/download" element={<DownloadPage />} />
      </Routes>
    </BrowserRouter>
  )
}