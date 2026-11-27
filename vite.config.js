import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  // Relative paths, so the built site works on GitHub Pages under /React-Playground/
  base: './',
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
})
