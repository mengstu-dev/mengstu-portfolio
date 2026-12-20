import { defineConfig } from 'vite';

// Using a relative base ensures assets resolve correctly on GitHub Pages
// project sites (e.g. https://<username>.github.io/<repo>/) and custom domains.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
  server: {
    port: 5173,
    open: false,
  },
});
