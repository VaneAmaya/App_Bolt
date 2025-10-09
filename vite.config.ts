import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  base: './',          // 👈 importante para rutas en Azure
  build: {
    outDir: 'dist',    // 👈 carpeta que Azure usa para desplegar
  },
})
