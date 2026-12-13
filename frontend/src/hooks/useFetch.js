import { useCallback, useEffect, useState } from 'react';

function isCancelledError(err) {
  return (
    err?.name === 'AbortError' ||
    err?.name === 'CanceledError' ||
    err?.code === 'ERR_CANCELED'
  );
}

/**
 * Hook reutilizable para peticiones asíncronas cancelables con AbortController.
 * Se re-ejecuta cuando cambia `fetcher` o al invocar `refetch()`.
 */
export function useFetch(fetcher, { enabled = true, initialData = null } = {}) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(Boolean(enabled));
  const [error, setError] = useState(null);
  const [status, setStatus] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const refetch = useCallback(() => {
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    let active = true;

    async function run() {
      setLoading(true);
      setError(null);
      setStatus(null);

      try {
        const result = await fetcher(controller.signal);
        if (!active) return;
        setData(result);
      } catch (err) {
        if (!active || isCancelledError(err)) return;
        setError(err);
        setStatus(err?.status ?? null);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    run();

    return () => {
      active = false;
      controller.abort();
    };
  }, [fetcher, enabled, reloadTick]);

  return { data, loading, error, status, refetch };
}
