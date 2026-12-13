import { Suspense, lazy, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ScientificCursor } from './components/ScientificCursor';
import { Home } from './pages/Home';
import { useRouter } from './hooks/useRouter';
import { Breadcrumbs } from './components/Breadcrumbs';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const PublicationsPage = lazy(() =>
  import('./pages/PublicationsPage').then((m) => ({ default: m.PublicationsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const ResearchLandingPage = lazy(() =>
  import('./pages/ResearchPages').then((m) => ({ default: m.ResearchLandingPage }))
);
const ResearchDetailPage = lazy(() =>
  import('./pages/ResearchPages').then((m) => ({ default: m.ResearchDetailPage }))
);
const FounderPage = lazy(() =>
  import('./pages/ResearchPages').then((m) => ({ default: m.FounderPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const HOME_SCROLL_SECTIONS = ['research-areas', 'facilities', 'founder'] as const;

export default function App() {
  const { path, activeHash, setActiveHash, navigate } = useRouter();

  // Lightweight scroll-spy for Home page section active indicators
  useEffect(() => {
    if (path !== '/') return;

    const handleScroll = () => {
      if (window.scrollY < 260) {
        setActiveHash('');
        return;
      }

      const scrollOffset = window.scrollY + 140;
      let matched = '';
      for (const id of HOME_SCROLL_SECTIONS) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.offsetTop;
        const bottom = top + element.offsetHeight;
        if (scrollOffset >= top && scrollOffset < bottom) {
          matched = id;
          break;
        }
      }
      setActiveHash(matched);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [path, setActiveHash]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#031024] text-[#F8FAFC]">
        <ScientificCursor />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0A66C2] focus:text-white focus:text-sm"
        >
          Skip to main content
        </a>

        <Header
          currentPath={path}
          activeHash={activeHash}
          onNavigate={navigate}
        />

        <Breadcrumbs pathname={path} onNavigate={navigate} />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={path}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <Suspense
                fallback={
                  <div className="min-h-[40vh] flex items-center justify-center text-xs font-mono uppercase tracking-[0.16em] text-[#93C5FD]">
                    Loading Materials Research Center...
                  </div>
                }
              >
                {path === '/' && <Home onNavigate={navigate} />}
                {path === '/about' && <AboutPage onNavigate={navigate} />}
                {path === '/research' && (
                  <ResearchLandingPage path={path} onNavigate={navigate} />
                )}
                {path === '/founder' && (
                  <FounderPage path={path} onNavigate={navigate} />
                )}
                {path === '/publications' && (
                  <PublicationsPage onNavigate={navigate} />
                )}
                {path === '/contact' && <ContactPage onNavigate={navigate} />}
                {path.startsWith('/research/') && (
                  <ResearchDetailPage path={path} onNavigate={navigate} />
                )}
                {path === '/404' && <NotFoundPage />}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
