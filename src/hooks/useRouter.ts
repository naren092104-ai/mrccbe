import { useCallback, useEffect, useState } from 'react';

export type RoutePath = '/' | '/about' | '/publications' | '/contact';

export interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/': {
    title:
      'Materials Research Center | Advanced Materials & Clean Energy Research, Coimbatore',
    description:
      'Material Research Center (MRC), Coimbatore, focuses on advanced functional materials, solid-state ionics, battery technologies, electrochemical characterization and clean energy research.',
  },
  '/about': {
    title: 'About MRC & Founder | Materials Research Center, Coimbatore',
    description:
      'Learn about Material Research Center (MRC), Coimbatore, founded by Prof. S. Selvasekarapandian, advancing solid-state ionics, electrochemistry, and clean energy storage.',
  },
  '/publications': {
    title: 'Research Publications (409) | Materials Research Center, Coimbatore',
    description:
      'Explore the 409 research publications led by Prof. S. Selvasekarapandian and Material Research Center (MRC), Coimbatore across solid-state ionics and energy materials.',
  },
  '/contact': {
    title: 'Contact & Laboratory Location | Materials Research Center, Coimbatore',
    description:
      'Connect with Material Research Center (MRC) in Ramanathapuram, Coimbatore for electrochemical characterization, research collaboration, and scholar testing slots.',
  },
};

function normalizePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/about') return '/about';
  if (cleaned === '/publications') return '/publications';
  if (cleaned === '/contact') return '/contact';
  return '/';
}

export function useRouter() {
  const [path, setPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );
  const [activeHash, setActiveHash] = useState<string>(() =>
    window.location.hash.replace(/^#/, '')
  );

  useEffect(() => {
    const meta = ROUTE_META[path];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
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
    const nextUrl = sectionId ? `${targetPath}#${sectionId}` : targetPath;
    if (
      window.location.pathname !== targetPath ||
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
