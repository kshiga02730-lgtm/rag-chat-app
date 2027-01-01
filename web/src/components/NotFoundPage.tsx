import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <main>
      <h1>ページが見つかりません</h1>
      <Link to="/chat">チャットに戻る</Link>
    </main>
  )
}
