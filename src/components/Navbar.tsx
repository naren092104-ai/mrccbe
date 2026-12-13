import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Menu, X, Mail, Phone, MessageCircle } from 'lucide-react';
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
  { label: 'Founder', path: '/', sectionId: 'founder' },
  { label: 'About MRC', path: '/about', sectionId: undefined },
  { label: 'Research', path: '/research', sectionId: undefined },
  { label: 'Facilities', path: '/', sectionId: 'facilities' },
  { label: 'Services', path: '/', sectionId: 'services' },
  { label: 'Publications', path: '/publications', sectionId: undefined },
  { label: 'Activities', path: '/', sectionId: 'activities' },
];

export function Navbar({ currentPath, activeHash, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
    if (item.label === 'Founder') {
      return (
        currentPath === '/founder' ||
        (currentPath === '/' && (!activeHash || activeHash === 'founder'))
      );
    }
    if (item.label === 'About MRC') {
      return (
        currentPath === '/about' ||
        (currentPath === '/' && activeHash === 'about-mrc')
      );
    }
    if (item.label === 'Research') {
      return (
        currentPath.startsWith('/research') ||
        (currentPath === '/' && activeHash === 'research-areas')
      );
    }
    if (item.sectionId) {
      return currentPath === '/' && activeHash === item.sectionId;
    }
    return currentPath === item.path;
  };

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    if (item.label === 'About MRC' && currentPath === '/') {
      onNavigate('/', 'about-mrc');
      return;
    }
    if (item.label === 'Research' && currentPath === '/') {
      onNavigate('/', 'research-areas');
      return;
    }
    onNavigate(item.path, item.sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white border-b border-[#DDE5EE] transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_4px_20px_rgba(6,29,53,0.08)]' : 'shadow-none'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone: Official Unmodified MRC Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          className="flex items-center gap-3.5 shrink-0 group"
          aria-label="Materials Research Center Home"
        >
          <MrcLogo size="md" />
          <div className="flex flex-col">
            <span className="font-serif font-bold text-[#061D35] text-base sm:text-lg tracking-tight whitespace-nowrap group-hover:text-[#1477B8] transition-colors">
              Materials Research Center
            </span>
            <span className="hidden sm:block text-[10px] font-mono tracking-[0.16em] uppercase text-[#4A5B6E]">
              Coimbatore · India
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links Matching Content Hierarchy 1 -> 8 */}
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
                    ? 'text-[#092D50] font-semibold'
                    : 'text-[#4A5B6E] hover:text-[#092D50]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#1477B8]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Contact CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              if (currentPath === '/') {
                onNavigate('/', 'contact');
              } else {
                onNavigate('/contact');
              }
            }}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#092D50] hover:bg-[#1477B8] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Contact</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-[#092D50] border border-[#DDE5EE] hover:bg-[#F4F7FA] transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Dedicated Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden bg-white border-t border-[#DDE5EE] shadow-xl"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5 space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-[#DDE5EE]">
              <MrcLogo size="sm" />
              <div className="min-w-0">
                <p className="font-serif font-bold text-sm text-[#061D35] truncate">
                  {MRC_CONTACT.organizationName}
                </p>
                <p className="text-xs text-[#4A5B6E] truncate">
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
                    className={`px-3 py-3 text-sm font-medium border-b border-[#F4F7FA] flex items-center justify-between ${
                      active
                        ? 'text-[#092D50] bg-[#F4F7FA] font-semibold'
                        : 'text-[#0D1B2A] hover:bg-[#F4F7FA]/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="text-xs font-mono text-[#1477B8]">
                        Current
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
                  if (currentPath === '/') {
                    onNavigate('/', 'contact');
                  } else {
                    onNavigate('/contact');
                  }
                }}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#092D50] hover:bg-[#1477B8] transition-colors"
              >
                Contact Laboratory
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[#DDE5EE]">
                <a
                  href={MRC_CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-[#092D50] bg-[#F4F7FA] border border-[#DDE5EE] hover:border-[#1477B8]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#1477B8]" aria-hidden="true" />
                  <span className="tabular-nums">{MRC_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={MRC_CONTACT.emailHref}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-[#092D50] bg-[#F4F7FA] border border-[#DDE5EE] hover:border-[#1477B8]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#1477B8]" aria-hidden="true" />
                  <span>Email MRC</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-white bg-[#1E8E43] hover:bg-[#176E33]"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
