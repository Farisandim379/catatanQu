import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import typography from '@tailwindcss/typography';

export default defineConfig({
  plugins: [
    tailwindcss({
      // Untuk Tailwind v4, darkMode dikonfigurasi di sini
      base: false, // Nonaktifkan base styles default jika perlu
    }),
    typography,
    react(),
  ],
});