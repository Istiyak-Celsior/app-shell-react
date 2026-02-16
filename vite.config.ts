import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/chat": {
        target: "http://localhost:3001",
        changeOrigin: true,
        rewrite: path => path.replace(/^\/chat/, "")
      },
      "/insurance": {
        target: "http://localhost:3002",
        changeOrigin: true,
        rewrite: path => path.replace(/^\/insurance/, "")
      }
    }
  }
});