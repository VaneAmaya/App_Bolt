import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  base: './', // ✅ importante para rutas relativas (Azure)
  build: {
    outDir: 'dist', // ✅ carpeta que Azure desplegará
    emptyOutDir: true, // 🧹 limpia la carpeta antes de cada build
  },
  server: {
    port: 5173, // 🔧 opcional: asegura puerto por defecto para desarrollo
    open: true, // 🔧 abre el navegador automáticamente
  },
})
