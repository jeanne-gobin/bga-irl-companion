import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/*
 * Vite + React config.
 *
 * NOTE on the current architecture:
 * This prototype loads React/ReactDOM from a CDN and transpiles its `.jsx`
 * files in the browser with Babel (the files share code via global `window.*`
 * scope rather than ES `import`/`export`). Because of that it needs NO bundling
 * step and deploys as a plain static site (see vercel.json + README).
 *
 * This config is included for a future migration to a real bundled build.
 * Before `npm run build:vite` will work, the global-scope `.jsx` files must be
 * converted to ES modules (add `import React from 'react'`, export/import each
 * component, drop the CDN <script> tags). Ask and I can do that conversion.
 *
 * For day-to-day local dev of the app as it is today, use `npm run dev`
 * (a static server) — not `npm run dev:vite`.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
