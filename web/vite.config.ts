import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    // Node.jsにはブラウザの画面がないので、画面の代わりになるjsdomの上でテストを動かす
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
