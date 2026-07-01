import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Servido em https://<user>.github.io/spacex-case-study/ (GitHub Pages).
  base: '/spacex-case-study/',
  build: {
    chunkSizeWarningLimit: 1600,
  },
})
