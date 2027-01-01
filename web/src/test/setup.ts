import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// 前のテストの画面が残ると、次のテストで同じ部品が2つ見つかるため、毎回消す
afterEach(() => {
  cleanup()
})
