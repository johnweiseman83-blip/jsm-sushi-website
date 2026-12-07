import { defineConfig } from 'vite';

// The GitHub Pages build lives under /jsm-sushi-website/. The dev server stays at /.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/jsm-sushi-website/' : '/',
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
}));
