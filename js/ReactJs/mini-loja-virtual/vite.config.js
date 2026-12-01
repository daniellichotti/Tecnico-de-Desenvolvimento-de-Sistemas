import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
      reporters: ['default', 'html'],
      outputFile: {
          html: './reports/index.html'
      }
  }
})
