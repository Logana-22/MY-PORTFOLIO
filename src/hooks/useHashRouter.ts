import { useCallback, useEffect, useState } from 'react';
import type { RoutePath } from '../data/portfolioData';

function parseHash(): RoutePath {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') return '/';
  return (raw.startsWith('/') ? raw : `/${raw}`) as RoutePath;
}

export function useHashRouter() {
  const [route, setRoute] = useState<RoutePath>(() => parseHash());
  const [historyStack, setHistoryStack] = useState<RoutePath[]>(() => [parseHash()]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setRoute(next);
      setHistoryStack((prev) => (prev[prev.length - 1] === next ? prev : [...prev, next]));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((to: RoutePath) => {
    const targetHash = `#${to}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const goBack = useCallback(
    (fallback: RoutePath = '/doors') => {
      if (historyStack.length > 1) {
        window.history.back();
      } else {
        navigate(fallback);
      }
    },
    [historyStack.length, navigate]
  );

  return { route, navigate, goBack };
}
