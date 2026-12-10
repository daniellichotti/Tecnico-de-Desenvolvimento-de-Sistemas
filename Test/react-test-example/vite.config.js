import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', //DOM FALSA,
    globals: true,
    setupFiles: './src/setupTests.js'
  }
})
