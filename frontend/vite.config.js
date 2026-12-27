import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // Backend services arrive in a later branch; proxy keeps API calls same-origin in dev.
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
  build: {
    target: 'es2020',
  },
})
