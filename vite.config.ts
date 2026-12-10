import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        privacyPolicy: 'privacy-policy/index.html',
        privacy: 'privacy/index.html',
      },
    },
  },
  server: {
    proxy: {
      // Local RSVP API (only used when VITE_RSVP_ENABLED=true)
      '/api/rsvp': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
      '/health': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
})
