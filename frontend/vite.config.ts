import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React runtime
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // Apollo GraphQL client
          'vendor-apollo': ['@apollo/client', 'graphql'],
          // Animation & icons
          'vendor-ui': ['framer-motion', 'react-icons', 'lucide-react'],
          // Canvas confetti
          'vendor-misc': ['canvas-confetti'],
        },
      },
    },
  },
});
