import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The WebGL/3D stack (three + react-three) is intentionally heavy but is
    // split into its own long-lived chunk so it caches separately and loads in
    // parallel with app code. The limit reflects that known, deliberate size.
    chunkSizeWarningLimit: 1100,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three')) return 'vendor-three'
            if (id.includes('motion')) return 'vendor-motion'
            if (id.includes('gsap')) return 'vendor-gsap'
            if (id.includes('react-router')) return 'vendor-router'
            if (id.includes('react')) return 'vendor-react'
            if (id.includes('lucide')) return 'vendor-icons'
          }
          return undefined
        },
      },
    },
  },
})
