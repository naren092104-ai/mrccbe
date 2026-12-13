import { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Home } from './pages/Home';
import { AboutPage } from './pages/AboutPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { ContactPage } from './pages/ContactPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { ResearchLandingPage, ResearchDetailPage, FounderPage } from './pages/ResearchPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { useRouter } from './hooks/useRouter';
import { Breadcrumbs } from './components/Breadcrumbs';

const HOME_SCROLL_SECTIONS = [
  'founder',
  'academic-achievements',
  'activities',
  'research-areas',
  'about-mrc',
  'facilities',
  'publications',
  'contact',
] as const;

export default function App() {
  const { path, activeHash, setActiveHash, navigate } = useRouter();

  useEffect(() => {
    if (path !== '/') return;

    const handleScroll = () => {
      if (window.scrollY < 160) {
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
      <div className="min-h-screen flex flex-col bg-[#F8F7F2] text-[#252525]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#252525] focus:text-[#F8F7F2] focus:text-sm"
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
              {path === '/' && <Home onNavigate={navigate} />}
              {path === '/founder' && (
                <FounderPage path={path} onNavigate={navigate} />
              )}
              {path === '/about' && <AboutPage onNavigate={navigate} />}
              {path === '/research' && (
                <ResearchLandingPage path={path} onNavigate={navigate} />
              )}
              {path === '/facilities' && (
                <FacilitiesPage onNavigate={navigate} />
              )}
              {path === '/activities' && (
                <ActivitiesPage onNavigate={navigate} />
              )}
              {path === '/publications' && (
                <PublicationsPage onNavigate={navigate} />
              )}
              {path === '/contact' && <ContactPage onNavigate={navigate} />}
              {path.startsWith('/research/') && (
                <ResearchDetailPage path={path} onNavigate={navigate} />
              )}
              {path === '/404' && <NotFoundPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
