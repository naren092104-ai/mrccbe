import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Home } from './pages/Home';
import { AboutPage } from './pages/AboutPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { ContactPage } from './pages/ContactPage';
import { useRouter } from './hooks/useRouter';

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
      <div className="min-h-screen flex flex-col bg-white text-[#142233]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#073B70] focus:text-white focus:text-sm"
        >
          Skip to main content
        </a>

        <Header
          currentPath={path}
          activeHash={activeHash}
          onNavigate={navigate}
        />

        <main id="main-content" className="flex-1">
          {path === '/' && <Home onNavigate={navigate} />}
          {path === '/about' && <AboutPage onNavigate={navigate} />}
          {path === '/publications' && <PublicationsPage onNavigate={navigate} />}
          {path === '/contact' && <ContactPage onNavigate={navigate} />}
        </main>

        <Footer onNavigate={navigate} />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
