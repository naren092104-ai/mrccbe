import { ExternalLink, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { MRC_CONTACT, getWhatsAppUrl } from '../lib/constants';
import { MrcLogo } from './MrcLogo';
import type { RoutePath } from '../hooks/useRouter';

interface FooterProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#061D35] text-white border-t border-[#092D50]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <MrcLogo size="lg" onDark />
              <div>
                <p className="font-serif font-bold text-lg text-white tracking-tight">
                  {MRC_CONTACT.organizationName}
                </p>
                <p className="text-xs text-[#CBD5E1] mt-0.5">
                  {MRC_CONTACT.cityRegion}
                </p>
              </div>
            </div>

            <p className="text-sm font-mono text-[#00A6C7]">
              {MRC_CONTACT.tagline}
            </p>

            <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-[44ch]">
              An academic materials research and electrochemical characterization center dedicated to solid-state ionics, energy storage technologies, and clean energy sustainability.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#00A6C7] mb-4">
              Institution
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/founder"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/founder');
                  }}
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Founder &amp; Director
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  About MRC
                </a>
              </li>
              <li>
                <a
                  href="/research"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/research');
                  }}
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Research Expertise
                </a>
              </li>
              <li>
                <a
                  href="/#facilities"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'facilities');
                  }}
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Research Facilities
                </a>
              </li>
              <li>
                <a
                  href="/#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'services');
                  }}
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Research Services
                </a>
              </li>
              <li>
                <a
                  href="/publications"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/publications');
                  }}
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Research Publications (409)
                </a>
              </li>
              <li>
                <a
                  href="/#activities"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'activities');
                  }}
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Academic Activities &amp; Workshops
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Contact &amp; Location
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#00A6C7] mb-4">
              Contact &amp; Location
            </h2>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00A6C7] shrink-0 mt-1" aria-hidden="true" />
                <span>{MRC_CONTACT.fullAddress}</span>
              </li>
              <li>
                <a
                  href={MRC_CONTACT.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#00A6C7] shrink-0" aria-hidden="true" />
                  <span>{MRC_CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={MRC_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#00A6C7] shrink-0" aria-hidden="true" />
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
                  <MessageCircle className="w-4 h-4 text-[#4ADE80] shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {MRC_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-xs font-mono text-[#00A6C7]">
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <a
                  href="https://www.mrccbe.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  https://www.mrccbe.in
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={MRC_CONTACT.mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00A6C7] hover:text-white transition-colors"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#94A3B8] pb-10 sm:pb-0">
          <p>
            © {year} Material Research Center (MRC), Coimbatore. All rights reserved.
          </p>
          <p>
            200A, Thiruvalluvar Nagar, Ramanathapuram, Coimbatore – 641045, Tamil Nadu, India
          </p>
        </div>
      </div>
    </footer>
  );
}
