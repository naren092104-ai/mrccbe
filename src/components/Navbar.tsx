import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X, Mail, Phone, MessageCircle } from 'lucide-react';
import { MRC_CONTACT, getWhatsAppUrl } from '../lib/constants';
import { getRouteUrl } from '../lib/seo';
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
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Founder', path: '/founder' },
  { label: 'About MRC', path: '/about' },
  { label: 'Research', path: '/research' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Activities', path: '/activities' },
  { label: 'Publications', path: '/publications' },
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
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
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
    if (item.path === '/' && currentPath === '/' && !activeHash) return true;
    if (item.path === '/founder' && currentPath === '/' && activeHash === 'founder') return true;
    if (item.path === '/about' && currentPath === '/' && activeHash === 'about-mrc') return true;
    if (item.path === '/research' && (currentPath.startsWith('/research') || (currentPath === '/' && activeHash === 'research-areas'))) return true;
    if (item.path === '/facilities' && currentPath === '/' && activeHash === 'facilities') return true;
    if (item.path === '/publications' && currentPath === '/' && activeHash === 'publications') return true;
    if (item.path === '/activities' && currentPath === '/' && activeHash === 'activities') return true;
    if (item.path === '/contact' && currentPath === '/' && activeHash === 'contact') return true;
    return currentPath === item.path;
  };

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(item.path);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-[#FFFFFF] border-b border-[#E8E5DD] transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_6px_24px_rgba(37,37,37,0.06)]' : 'shadow-none'
      }`}
    >
      {/* Subtle Muted Gold Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-[#A88954]"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand Zone */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="flex md:hidden xl:flex items-center gap-3 shrink-0 group"
          aria-label="MRC – Materials Research Center Home"
        >
          <MrcLogo size="md" />
          <div className="flex flex-col">
            <span className="font-serif font-semibold text-[#252525] text-base sm:text-[1.05rem] tracking-tight whitespace-nowrap group-hover:text-[#A88954] transition-colors duration-200">
              Materials Research Center
            </span>
            <span className="text-[11px] font-sans text-[#77746D] leading-none mt-0.5">
              Coimbatore
            </span>
          </div>
        </a>

        {/* Desktop Editorial Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex flex-1 items-center justify-center gap-3 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <a
                key={item.label}
                href={getRouteUrl(item.path)}
                onClick={(e) => handleLinkClick(e, item)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-xs lg:text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                  active
                    ? 'text-[#252525] font-semibold'
                    : 'text-[#77746D] hover:text-[#252525]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    aria-hidden="true"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#A88954]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Research Enquiry CTA + Mobile Menu Trigger */}
        <div className="flex md:hidden xl:flex items-center gap-3 shrink-0">
          <a
            href={getRouteUrl('/contact')}
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/contact');
            }}
            className="hidden xl:inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#F8F7F2] bg-[#1E3A2F] hover:bg-[#A88954] rounded-[4px] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Research Enquiry</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#252525] border border-[#E8E5DD] hover:bg-[#F8F7F2] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-[#FFFFFF] border-t border-[#E8E5DD] overflow-hidden shadow-lg"
          >
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-[#E8E5DD]">
                <MrcLogo size="sm" />
                <div className="min-w-0">
                  <p className="font-serif font-semibold text-sm text-[#252525] truncate">
                    {MRC_CONTACT.organizationName}
                  </p>
                  <p className="text-xs text-[#77746D] truncate">
                    {MRC_CONTACT.cityRegion}
                  </p>
                </div>
              </div>

              <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-0.5">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item);
                  return (
                    <a
                      key={item.label}
                      href={getRouteUrl(item.path)}
                      onClick={(e) => handleLinkClick(e, item)}
                      aria-current={active ? 'page' : undefined}
                      className={`px-3 py-3 text-sm font-medium border-b border-[#F8F7F2] flex items-center justify-between ${
                        active
                          ? 'text-[#252525] bg-[#F8F7F2] font-semibold'
                          : 'text-[#77746D] hover:text-[#252525] hover:bg-[#F8F7F2]/60'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="text-[11px] font-mono text-[#A88954]">
                          Active
                        </span>
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-2 space-y-3">
                <a
                  href={getRouteUrl('/contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate('/contact');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#F8F7F2] bg-[#1E3A2F] hover:bg-[#A88954] transition-colors"
                >
                  <span>Research Enquiry</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[#E8E5DD]">
                  <a
                    href={MRC_CONTACT.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-[#252525] bg-[#F8F7F2] border border-[#E8E5DD] hover:border-[#A88954]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#A88954]" aria-hidden="true" />
                    <span className="tabular-nums">{MRC_CONTACT.phoneDisplay}</span>
                  </a>
                  <a
                    href={MRC_CONTACT.emailHref}
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-[#252525] bg-[#F8F7F2] border border-[#E8E5DD] hover:border-[#A88954]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#A88954]" aria-hidden="true" />
                    <span>Email MRC</span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-white bg-[#1E3A2F] hover:bg-[#84917D] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
