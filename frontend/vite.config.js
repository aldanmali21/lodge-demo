import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // Single-lodge pitch builds (VITE_ONLY_LODGE) are private previews: keep every page out of search engines.
  const noindex = {
    name: 'pitch-noindex',
    transformIndexHtml: html => env.VITE_ONLY_LODGE ? html.replace('<head>', '<head>\n    <meta name="robots" content="noindex, nofollow" />') : html,
  }
  return {
    plugins: [react(), noindex],
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://localhost:4000',
          changeOrigin: true,
        },
      },
    },
  }
})
