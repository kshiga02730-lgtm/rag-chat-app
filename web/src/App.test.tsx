import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import { App } from './App.tsx'

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

test('/chat を開くと、チャット画面が表示される', () => {
  renderAt('/chat')
  expect(screen.getByRole('heading', { name: 'RAGチャット' })).toBeInTheDocument()
})

test('/ を開くと、チャット画面に移る', () => {
  renderAt('/')
  expect(screen.getByRole('heading', { name: 'RAGチャット' })).toBeInTheDocument()
})

test('存在しないURLを開くと、見つからないことを伝える', () => {
  renderAt('/no-such-page')
  expect(screen.getByRole('heading', { name: 'ページが見つかりません' })).toBeInTheDocument()
})
