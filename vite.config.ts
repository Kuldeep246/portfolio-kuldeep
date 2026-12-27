import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { contentInHtml } from './vite/contentInHtml.ts';

export default defineConfig({
  appType: 'mpa', // unknown addresses are a 404, not the home page
  plugins: [react(), contentInHtml()],
  build: {
    rolldownOptions: { input: ['index.html', '404.html'] },
  },
});
