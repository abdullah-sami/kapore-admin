import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/storehouse/',
  server: {
    port: 5174,
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})