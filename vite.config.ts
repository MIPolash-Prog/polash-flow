import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Served from https://mipolash-prog.github.io/polash-flow/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/polash-flow/',
  preview: {
    port: 5174,
    host: '0.0.0.0',
    allowedHosts: true,
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
