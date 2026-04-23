import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  build: {
    /* Target modern browsers — smaller output, no legacy polyfills */
    target: 'es2020',

    /* Warn if any chunk exceeds 400kb */
    chunkSizeWarningLimit: 400,

    rollupOptions: {
      output: {
        /* Split vendor code into separate cached chunks */
        manualChunks: {
          'react-vendor':  ['react', 'react-dom'],
          'router-vendor': ['react-router-dom'],
          'motion-vendor': ['framer-motion'],
        },
      },
    },
  },
});
