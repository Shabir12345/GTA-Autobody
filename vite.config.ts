import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Pre-compress reporting only; Vercel handles the actual encoding.
    reportCompressedSize: true,
  },
});
