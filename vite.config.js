import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Generate single JS and CSS files for easier Shopify integration
    rollupOptions: {
      output: {
        entryFileNames: 'revoral-quiz.js',
        chunkFileNames: 'revoral-quiz-[name].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name.endsWith('.css')) {
            return 'revoral-quiz.css'
          }
          return 'assets/[name].[ext]'
        }
      }
    }
  }
})
