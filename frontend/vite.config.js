import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function extractValidOrigins(rawList) {
  if (!rawList) return [];
  const origins = [];
  for (const item of rawList.split(',')) {
    const trimmed = item.trim();
    if (!trimmed || trimmed === '*') continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        origins.push(parsed.origin);
      }
    } catch {
      // Ignorar entradas no válidas
    }
  }
  return Array.from(new Set(origins));
}

function injectProdCsp(env) {
  const connectOrigins = new Set([
    "'self'",
    'http://127.0.0.1:3000',
    'http://localhost:3000',
  ]);
  for (const origin of extractValidOrigins(env.VITE_API_URL)) {
    connectOrigins.add(origin);
  }
  for (const origin of extractValidOrigins(env.VITE_CSP_CONNECT_SRC)) {
    connectOrigins.add(origin);
  }

  const imgOrigins = new Set([
    "'self'",
    'https:',
    'http://127.0.0.1:*',
    'http://localhost:*',
    'data:',
  ]);
  for (const origin of extractValidOrigins(env.VITE_ALLOWED_IMAGE_ORIGINS)) {
    imgOrigins.add(origin);
  }

  const cspDirectives = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    `img-src ${Array.from(imgOrigins).join(' ')}`,
    `connect-src ${Array.from(connectOrigins).join(' ')}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');

  return {
    name: 'inject-prod-csp',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const cspMeta = `    <meta http-equiv="Content-Security-Policy" content="${cspDirectives};" />`;
      return html.replace('</head>', `${cspMeta}\n  </head>`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const devPort = Number.parseInt(env.VITE_DEV_PORT || '5173', 10) || 5173;
  const previewPort = Number.parseInt(env.VITE_PREVIEW_PORT || '4173', 10) || 4173;

  return {
    base: env.VITE_BASE_PATH || '/',
    plugins: [react(), injectProdCsp(env)],
    server: {
      host: '127.0.0.1',
      port: devPort,
      proxy: {
        '/api': {
          target: env.VITE_DEV_PROXY_TARGET || 'http://127.0.0.1:3000',
          changeOrigin: true,
        },
      },
    },
    preview: {
      host: '127.0.0.1',
      port: previewPort,
    },
    test: {
      environment: 'node',
    },
  };
});
