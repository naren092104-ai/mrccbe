import { ExternalLink, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { MRC_CONTACT, getWhatsAppUrl } from '../lib/constants';
import { getRouteUrl } from '../lib/seo';
import { MrcLogo } from './MrcLogo';
import { Reveal } from './Reveal';
import type { RoutePath } from '../hooks/useRouter';

interface FooterProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#252525] text-[#F8F7F2] border-t border-[#3A3834]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Institutional Identity */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-4">
                <MrcLogo size="lg" onDark />
                <div>
                  <p className="font-serif font-semibold text-lg text-white tracking-tight">
                    {MRC_CONTACT.organizationName}
                  </p>
                  <p className="text-xs text-[#E8E5DD]/75 mt-0.5">
                    Run by: {MRC_CONTACT.trustName}
                  </p>
                </div>
              </div>

              <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#A88954]">
                {MRC_CONTACT.tagline}
              </p>

              <p className="text-sm text-[#E8E5DD]/80 leading-relaxed max-w-[44ch]">
                An academic materials research and electrochemical characterization center in Coimbatore dedicated to solid-state ionics, energy storage technologies, and clean energy research.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-3">
              <h2 className="text-xs font-mono font-medium uppercase tracking-[0.18em] text-[#A88954] mb-4">
                Navigation
              </h2>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', path: '/' as RoutePath },
                  { label: 'Founder', path: '/founder' as RoutePath },
                  { label: 'About MRC', path: '/about' as RoutePath },
                  { label: 'Research', path: '/research' as RoutePath },
                  { label: 'Facilities', path: '/facilities' as RoutePath },
                  { label: 'Publications', path: '/publications' as RoutePath },
                  { label: 'Activities', path: '/activities' as RoutePath },
                  { label: 'Contact', path: '/contact' as RoutePath },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={getRouteUrl(link.path)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.path);
                      }}
                      className="text-[#E8E5DD]/85 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Location */}
            <div className="lg:col-span-4">
              <h2 className="text-xs font-mono font-medium uppercase tracking-[0.18em] text-[#A88954] mb-4">
                Contact &amp; Location
              </h2>
              <ul className="space-y-3 text-sm text-[#E8E5DD]/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#A88954] shrink-0 mt-1" aria-hidden="true" />
                  <span>{MRC_CONTACT.fullAddress}</span>
                </li>
                <li>
                  <a
                    href={MRC_CONTACT.emailHref}
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#A88954] shrink-0" aria-hidden="true" />
                    <span>{MRC_CONTACT.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={MRC_CONTACT.phoneHref}
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#A88954] shrink-0" aria-hidden="true" />
                    <span>{MRC_CONTACT.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                  >
                    <MessageCircle className="w-4 h-4 text-[#84917D] shrink-0" aria-hidden="true" />
                    <span>WhatsApp: {MRC_CONTACT.phoneDisplay}</span>
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-xs font-mono text-[#A88954]">
                  <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <a
                    href={MRC_CONTACT.domain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {MRC_CONTACT.domain}
                  </a>
                </li>
                <li className="pt-1">
                  <a
                    href={MRC_CONTACT.mapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A88954] hover:text-white transition-colors"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#E8E5DD]/65 pb-10 sm:pb-0">
            <p>
              © {year} MRC – Materials Research Center, Coimbatore. All rights reserved.
            </p>
            <p>
              200A, Thiruvalluvar Nagar, Ramanathapuram, Coimbatore – 641045, Tamil Nadu, India
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
