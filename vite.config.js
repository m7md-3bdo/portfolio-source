import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths relative, so the build works on GitHub Pages
// (https://m7md-3bdo.github.io/<repo>/) or any static host without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
});
