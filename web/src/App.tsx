import { Navigate, Route, Routes } from 'react-router'
import { NotFoundPage } from './components/NotFoundPage.tsx'
import { ChatPage } from './features/chat/ChatPage.tsx'

export function App() {
  return (
    <Routes>
      {/* replace を付けないと、ブラウザの「戻る」で / に戻り、また /chat に移されて抜けられない */}
      <Route path="/" element={<Navigate to="/chat" replace />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
