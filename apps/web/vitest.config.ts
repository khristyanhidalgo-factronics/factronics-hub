import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

const appDir = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  root: appDir,
  plugins: [react()],
  define: {
    __SUPABASE_URL__: JSON.stringify(''),
    __SUPABASE_PUBLISHABLE_KEY__: JSON.stringify(''),
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test-setup.ts'],
  },
})
