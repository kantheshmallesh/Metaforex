import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Improve chunking for better caching and faster loads
    rollupOptions: {
      output: {
        // Manual chunks — split heavy libraries into separate files
        // so browsers can cache them independently
        manualChunks: {
          // React core — changes rarely
          'react-vendor': ['react', 'react-dom'],
          // Router — changes rarely
          'router': ['react-router-dom'],
          // Animation library — changes rarely
          'framer': ['framer-motion'],
          // Icons — changes rarely
          'icons': ['lucide-react'],
        }
      }
    },
    // Raise chunk size warning threshold (we have intentionally large chunks like the globe)
    chunkSizeWarningLimit: 2000,
    // Target modern browsers for smaller output
    target: 'es2020',
    // Minify with esbuild (default, fastest)
    minify: 'esbuild',
    // Generate sourcemaps for production debugging (optional — remove if not needed)
    sourcemap: false,
    // Ensure CSS is split per chunk for faster loading
    cssCodeSplit: true,
  }
})
