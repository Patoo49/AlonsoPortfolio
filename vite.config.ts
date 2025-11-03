
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // For GitHub Pages set base to '/<REPO_NAME>/' e.g. base: '/alonso-portfolio/'
  // base: '/alonso-portfolio/',
  server: {
    port: 5173
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
