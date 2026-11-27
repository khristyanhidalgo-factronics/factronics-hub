import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

const appDir = fileURLToPath(new URL('.', import.meta.url))
const envDir = fileURLToPath(new URL('../..', import.meta.url))
const base = process.env.BASE_PATH ?? '/'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, envDir, '')
  return {
    base,
    envDir,
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: false,
        includeAssets: ['favicon.svg', 'icons/*.png'],
        manifest: {
          name: 'Factronics Hub Técnico',
          short_name: 'Hub Técnico',
          description:
            'Herramientas de campo Factronics: consumo, partes, academia y biblioteca técnica, con operación offline.',
          lang: 'es',
          start_url: base,
          scope: base,
          display: 'standalone',
          orientation: 'any',
          theme_color: '#0A1220',
          background_color: '#08101C',
          categories: ['productivity', 'education', 'utilities'],
          icons: [
            {
              src: 'icons/icon-192.png',
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: 'icons/icon-512.png',
              sizes: '512x512',
              type: 'image/png',
            },
            {
              src: 'icons/icon-maskable-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
          navigateFallback: 'index.html',
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
        },
        devOptions: { enabled: false },
      }),
    ],
    define: {
      __SUPABASE_URL__: JSON.stringify(env.SUPABASE_URL ?? ''),
      __SUPABASE_PUBLISHABLE_KEY__: JSON.stringify(env.SUPABASE_PUBLISHABLE_KEY ?? ''),
    },
    server: {
      port: 5174,
      strictPort: true,
      host: '127.0.0.1',
      fs: { allow: [envDir] },
    },
    preview: {
      port: 4174,
      strictPort: true,
      host: '127.0.0.1',
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
    },
    root: appDir,
  }
})
