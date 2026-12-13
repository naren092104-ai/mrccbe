import { useCallback, useEffect, useState } from 'react';
import { applyPageSeo, getPageSeo, getRouteUrl, type RoutePath } from '../lib/seo';

export type {RoutePath} from '../lib/seo';

type AppRoutePath = RoutePath | '/404';

function normalizePath(pathname: string): AppRoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return getPageSeo(cleaned).noIndex ? '/404' : (cleaned as RoutePath);
}

export function useRouter() {
  const [path, setPath] = useState<AppRoutePath>(() => {
    const initialPath =
      typeof window === 'undefined'
        ? (globalThis as typeof globalThis & { __MRC_PRERENDER_PATH__?: string })
            .__MRC_PRERENDER_PATH__ ?? '/'
        : window.location.pathname;
    return normalizePath(initialPath);
  });
  const [activeHash, setActiveHash] = useState<string>(() =>
    typeof window === 'undefined' ? '' : window.location.hash.replace(/^#/, '')
  );

  useEffect(() => {
    applyPageSeo(path);
  }, [path]);

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
      setActiveHash(window.location.hash.replace(/^#/, ''));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((targetPath: RoutePath, sectionId?: string) => {
    const routeUrl = getRouteUrl(targetPath);
    const nextUrl = sectionId ? `${routeUrl}#${sectionId}` : routeUrl;
    if (
      window.location.pathname !== routeUrl ||
      window.location.hash !== (sectionId ? `#${sectionId}` : '')
    ) {
      window.history.pushState({}, '', nextUrl);
    }

    setPath(targetPath);
    setActiveHash(sectionId ?? '');

    if (sectionId) {
      window.requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return {
    path,
    activeHash,
    setActiveHash,
    navigate,
  };
}
