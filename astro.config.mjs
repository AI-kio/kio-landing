// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  build: {
    // CSS sempre em arquivo: a CSP (vercel.json) não libera estilo inline.
    inlineStylesheets: 'never',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Scripts sempre em arquivo: com 0, o Astro não embute os pequenos no HTML,
      // e a CSP pode exigir script-src 'self' sem 'unsafe-inline'.
      assetsInlineLimit: 0,
    },
  },
});
