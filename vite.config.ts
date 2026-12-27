import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import content from './src/content.json' with { type: 'json' };

/** Fills the %PLACEHOLDERS% in index.html, so its text also comes from content.json. */
function contentInHtml(): Plugin {
  const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return {
    name: 'content-in-html',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html
          .replaceAll('%TITLE%', escape(content.meta.title))
          .replaceAll('%DESCRIPTION%', escape(content.meta.description)),
    },
  };
}

export default defineConfig({
  plugins: [react(), contentInHtml()],
});
