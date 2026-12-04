import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // il sito sta alla radice di https://soccorsoazzurra.it (Cloudflare Pages)
  base: '/',
  plugins: [react(), tailwindcss()],
  // manifest: il prerender lo usa per il modulepreload del chunk di ogni pagina
  build: { manifest: true, cssCodeSplit: false, assetsInlineLimit: 0 },
});
