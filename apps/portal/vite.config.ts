import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const appDir = fileURLToPath(new URL('.', import.meta.url))
const envDir = fileURLToPath(new URL('../..', import.meta.url))

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, envDir, '')
  return {
    base: process.env.BASE_PATH ?? '/',
    envDir,
    plugins: [react()],
    define: {
      __SUPABASE_URL__: JSON.stringify(env.SUPABASE_URL ?? ''),
      __SUPABASE_PUBLISHABLE_KEY__: JSON.stringify(env.SUPABASE_PUBLISHABLE_KEY ?? ''),
    },
    server: {
      port: 5173,
      strictPort: true,
      host: '127.0.0.1',
      fs: { allow: [envDir] },
    },
    preview: {
      port: 4173,
      strictPort: true,
      host: '127.0.0.1',
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      // Las páginas interiores ya usan lazy loading; el shell compartido ronda 156 kB gzip.
      chunkSizeWarningLimit: 600,
    },
    root: appDir,
  }
})
