import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function injectProdCsp() {
  return {
    name: 'inject-prod-csp',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const cspMeta =
        '    <meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\'; style-src \'self\' https://fonts.googleapis.com; font-src \'self\' https://fonts.gstatic.com; img-src \'self\' https: http://127.0.0.1:* http://localhost:* data:; connect-src \'self\' http://127.0.0.1:3000 http://localhost:3000 https:; object-src \'none\'; base-uri \'self\'; form-action \'self\';" />';
      return html.replace('</head>', `${cspMeta}\n  </head>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), injectProdCsp()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
  test: {
    environment: 'node',
  },
});
