import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/orbyt-ecommerce-website-design/' : '/',
  server: {
    port: 5173,
    host: true,
  },
});
