import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { MRC_CONTACT, getWhatsAppUrl } from '../lib/constants';
import { Navbar } from './Navbar';
import type { RoutePath } from '../hooks/useRouter';

interface HeaderProps {
  currentPath: RoutePath;
  activeHash: string;
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function Header({ currentPath, activeHash, onNavigate }: HeaderProps) {
  return (
    <>
      {/* Top Institutional Contact Strip — scrolls naturally so mobile sticky height stays minimal */}
      <div className="bg-[#073B70] text-white border-b border-[#064A89]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs">
          <div className="flex items-center gap-2 text-[#EAF6FF]">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#EAF6FF]/80" aria-hidden="true" />
            <span>{MRC_CONTACT.cityRegion}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={MRC_CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 text-[#EAF6FF] hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0 text-[#EAF6FF]/80" aria-hidden="true" />
              <span className="break-all sm:break-normal">{MRC_CONTACT.email}</span>
            </a>

            <span className="hidden sm:inline text-white/30" aria-hidden="true">
              |
            </span>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#EAF6FF] hover:text-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0 text-[#5CE18B]" aria-hidden="true" />
              <span className="tabular-nums">WhatsApp: {MRC_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Primary Sticky Navigation */}
      <Navbar
        currentPath={currentPath}
        activeHash={activeHash}
        onNavigate={onNavigate}
      />
    </>
  );
}
