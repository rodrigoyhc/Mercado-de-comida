export function normalizeUrl(value, fallback = '/api') {
  const raw = typeof value === 'string' ? value.trim() : '';
  if (!raw) return fallback;
  return raw.replace(/\/+$/, '') || '/';
}

export function parsePositiveInt(value, fallback) {
  const parsed = Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function parseBoolean(value, fallback = false) {
  if (value === undefined || value === null || value === '') return fallback;
  const normalized = String(value).trim().toLowerCase();
  if (normalized === 'true' || normalized === '1') return true;
  if (normalized === 'false' || normalized === '0') return false;
  return fallback;
}

export function parseOriginsList(value) {
  if (typeof value !== 'string' || !value.trim()) return [];
  const origins = [];
  for (const entry of value.split(',')) {
    const trimmed = entry.trim();
    if (!trimmed || trimmed === '*') continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        origins.push(parsed.origin);
      }
    } catch {
      // Ignorar orígenes malformados
    }
  }
  return Array.from(new Set(origins));
}

const metaEnv = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const ENV = Object.freeze({
  API_URL: normalizeUrl(metaEnv.VITE_API_URL, '/api'),
  API_TIMEOUT_MS: parsePositiveInt(metaEnv.VITE_API_TIMEOUT_MS, 10000),
  API_WITH_CREDENTIALS: parseBoolean(metaEnv.VITE_API_WITH_CREDENTIALS, false),
  APP_NAME: (typeof metaEnv.VITE_APP_NAME === 'string' && metaEnv.VITE_APP_NAME.trim()) || 'QUESTA',
  ALLOWED_IMAGE_ORIGINS: Object.freeze(parseOriginsList(metaEnv.VITE_ALLOWED_IMAGE_ORIGINS)),
});
