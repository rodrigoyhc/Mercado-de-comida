import { describe, expect, it } from 'vitest';
import {
  normalizeUrl,
  parseBoolean,
  parseOriginsList,
  parsePositiveInt,
} from './env.js';

describe('env config helpers', () => {
  it('normaliza URLs eliminando barras finales y aplicando fallback', () => {
    expect(normalizeUrl(undefined, '/api')).toBe('/api');
    expect(normalizeUrl('  ', '/api')).toBe('/api');
    expect(normalizeUrl('https://api.ejemplo.mx/api///', '/api')).toBe(
      'https://api.ejemplo.mx/api'
    );
    expect(normalizeUrl('/', '/api')).toBe('/');
  });

  it('parsea enteros positivos y usa fallback para valores inválidos', () => {
    expect(parsePositiveInt('15000', 10000)).toBe(15000);
    expect(parsePositiveInt('0', 10000)).toBe(10000);
    expect(parsePositiveInt('-5', 10000)).toBe(10000);
    expect(parsePositiveInt('abc', 10000)).toBe(10000);
  });

  it('parsea orígenes válidos ignorando wildcards y esquemas inseguros', () => {
    expect(
      parseOriginsList(
        'https://cdn.ejemplo.mx/ruta, *, javascript:alert(1), http://203.0.113.10:8080/img, https://cdn.ejemplo.mx'
      )
    ).toEqual(['https://cdn.ejemplo.mx', 'http://203.0.113.10:8080']);
    expect(parseOriginsList('')).toEqual([]);
  });

  it('parsea booleanos de configuración CORS con fallback seguro', () => {
    expect(parseBoolean('true', false)).toBe(true);
    expect(parseBoolean('1', false)).toBe(true);
    expect(parseBoolean('false', true)).toBe(false);
    expect(parseBoolean('0', true)).toBe(false);
    expect(parseBoolean('invalid', false)).toBe(false);
    expect(parseBoolean(undefined, false)).toBe(false);
  });
});
