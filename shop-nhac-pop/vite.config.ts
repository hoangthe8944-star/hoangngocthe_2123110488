import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Chuỗi '/api' khớp với yêu cầu API của bạn
      '/api': {
        target: 'http://localhost:8080', // Địa chỉ máy chủ backend của bạn
        changeOrigin: true, // Cần thiết cho các virtual hosted sites
        secure: false,      // Không xác minh chứng chỉ SSL
      }
    }
  }
})