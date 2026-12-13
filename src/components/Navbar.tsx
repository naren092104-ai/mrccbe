import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, Mail, Phone, MessageCircle } from 'lucide-react';
import { MRC_CONTACT, getWhatsAppUrl } from '../lib/constants';
import { MrcLogo } from './MrcLogo';
import type { RoutePath } from '../hooks/useRouter';

interface NavbarProps {
  currentPath: string;
  activeHash: string;
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

interface NavItem {
  label: string;
  path: RoutePath;
  sectionId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About MRC', path: '/about' },
  { label: 'Research Areas', path: '/', sectionId: 'research-areas' },
  { label: 'Facilities', path: '/', sectionId: 'facilities' },
  { label: 'Publications', path: '/publications' },
  { label: 'Founder', path: '/', sectionId: 'founder' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar({ currentPath, activeHash, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const isActive = (item: NavItem): boolean => {
    if (item.sectionId) {
      return currentPath === '/' && activeHash === item.sectionId;
    }
    if (item.path === '/') {
      return currentPath === '/' && !activeHash;
    }
    if (item.path === '/about' && currentPath === '/about') return true;
    if (item.path === '/publications' && currentPath === '/publications') return true;
    if (item.path === '/contact' && currentPath === '/contact') return true;
    return currentPath === item.path;
  };

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(item.path, item.sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D8E2EC] transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_6px_24px_rgba(4,19,38,0.08)]' : 'shadow-none'
      }`}
    >
      {/* Precision Top Scroll Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-[#0A66C2]"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone: Official Unmodified MRC Logo + Single-Line Institutional Name */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-[#0878C9]"
          aria-label="Materials Research Center Home"
        >
          <MrcLogo size="md" />
          <div className="flex flex-col">
            <span className="font-serif font-bold text-[#072A54] text-sm sm:text-base tracking-tight whitespace-nowrap group-hover:text-[#0A66C2] transition-colors">
              Materials Research Center
            </span>
            <span className="hidden sm:block text-[10px] font-mono tracking-[0.14em] uppercase text-[#475569]">
              Coimbatore · India
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            const href = item.sectionId
              ? `${item.path}#${item.sectionId}`
              : item.path;
            return (
              <a
                key={item.label}
                href={href}
                onClick={(e) => handleLinkClick(e, item)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#072A54] font-semibold'
                    : 'text-[#475569] hover:text-[#072A54]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0A66C2]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#072A54] hover:bg-[#0A66C2] transition-colors whitespace-nowrap shrink-0"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-[#072A54] border border-[#D8E2EC] hover:bg-[#EAF6FF] transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden bg-white border-t border-[#D8E2EC] shadow-lg"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-5 space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-[#D8E2EC]">
              <MrcLogo size="sm" />
              <div className="min-w-0">
                <p className="font-serif font-bold text-sm text-[#072A54] truncate">
                  {MRC_CONTACT.organizationName}
                </p>
                <p className="text-xs text-[#475569] truncate">
                  {MRC_CONTACT.cityRegion}
                </p>
              </div>
            </div>

            <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item);
                const href = item.sectionId
                  ? `${item.path}#${item.sectionId}`
                  : item.path;
                return (
                  <a
                    key={item.label}
                    href={href}
                    onClick={(e) => handleLinkClick(e, item)}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3 py-3 text-sm font-medium border-b border-[#F1F5F9] flex items-center justify-between ${
                      active
                        ? 'text-[#072A54] bg-[#EAF6FF]/60 font-semibold'
                        : 'text-[#0F1D2E] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="text-xs text-[#0A66C2] font-normal">
                        Active
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-2 space-y-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate('/contact');
                }}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#072A54] hover:bg-[#0A66C2] transition-colors"
              >
                Contact Us
              </a>

              {/* Mobile Direct Contact Section */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[#D8E2EC]">
                <a
                  href={MRC_CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-[#072A54] bg-[#F8FAFC] border border-[#D8E2EC] hover:bg-[#EAF6FF]"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="tabular-nums">{MRC_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={MRC_CONTACT.emailHref}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-[#072A54] bg-[#F8FAFC] border border-[#D8E2EC] hover:bg-[#EAF6FF]"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Email MRC</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-white bg-[#1E8E43] hover:bg-[#187637]"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
