import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // Relative base so the same build works from a domain root and from a
  // subpath (e.g. GitHub Pages: /stadia-controller-flasher/) alike.
  base: './',
  plugins: [react()],
  build: {
    manifest: true,
  },
})
