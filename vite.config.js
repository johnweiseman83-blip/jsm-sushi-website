import { defineConfig } from 'vite';

// The GitHub Pages build lives under /jsm-sushi-website/. The dev server stays at /.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/jsm-sushi-website/' : '/',
  build: {
    // The three.js chunk (about 540 kB, 135 kB gzipped) loads lazily on desktop only, after the page.
    chunkSizeWarningLimit: 600,
    // Photos stay real files (never inlined as data URLs), so each one maps to a CREDITS.md row.
    assetsInlineLimit: (filePath) => (filePath.includes('/assets/photos/') ? false : undefined),
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
}));
