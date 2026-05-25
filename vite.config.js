import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // Dev-focused performance + stable port
  server: {
    port: 5173,
    strictPort: true,

    // Prevent “old cached assets” feeling during dev
    headers: {
      'Cache-Control': 'no-store, max-age=0, must-revalidate',
      Pragma: 'no-cache',
      Expires: '0',
    },

    // Faster file detection (use polling where needed)
    watch: {
      usePolling: true,
      interval: 100,
      // Helps on networked/OneDrive folders
      awaitWriteFinish: {
        stabilityThreshold: 50,
        pollInterval: 10,
      },
    },
  },

  // Aggressive HMR tuning
  clearScreen: false,

  // (Vite 8) HMR options
  hmr: {
    overlay: true,
  },
});
