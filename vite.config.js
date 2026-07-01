import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Dev roda na raiz (localhost:5173/); o build de produção usa o subcaminho
  // do GitHub Pages: https://<user>.github.io/spacex-case-study/
  base: command === 'build' ? '/spacex-case-study/' : '/',
  build: {
    chunkSizeWarningLimit: 1600,
  },
}))
