import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

let baseUrl = 'http://192.168.1.173:1116'
// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    proxy: {
      '/api': {
        target: baseUrl,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      '/public': baseUrl,
      '/upload': baseUrl,
    }
  }
})
