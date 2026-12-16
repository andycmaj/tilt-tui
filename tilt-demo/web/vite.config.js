import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({

  // ↓↓↓ change to logLevel: 'info' ↓↓↓
  logLevel: 'warn',
  // ↑↑↑ change to logLevel: 'info' ↑↑↑


  plugins: [react()],
  server: {
    hmr: {
      clientPort: process.env.VITE_CLIENT_PORT || null
    },
    proxy: {
      '^/api': {
        target: 'http://api',
        changeOrigin: true
      }
    }
  }
})
