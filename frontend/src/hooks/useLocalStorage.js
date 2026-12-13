import { useEffect, useState } from 'react';

/**
 * Sincroniza estado no sensible con localStorage manejando errores de parseo o cuota.
 */
export function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Ignorar errores de escritura por cuota o modo privado
    }
  }, [key, state]);

  return [state, setState];
}
