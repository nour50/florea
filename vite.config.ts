import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Deployed to https://nour50.github.io/florea/
export default defineConfig({
  base: '/florea/',
  plugins: [react()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap')) return 'gsap'
          if (id.includes('node_modules/react')) return 'react'
        },
      },
    },
  },
})
