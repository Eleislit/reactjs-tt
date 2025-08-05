import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  plugins: [react()],
})


// This configuration sets up a Vite project with React, and configures a proxy for API requests to a JSON server running on port 8000. The proxy rewrites the path to remove the `/api` prefix, allowing you to access your jobs data via `/api/jobs` in your React components.