import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { MRC_CONTACT, getWhatsAppUrl } from '../lib/constants';
import { Navbar } from './Navbar';
import type { RoutePath } from '../hooks/useRouter';

interface HeaderProps {
  currentPath: string;
  activeHash: string;
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function Header({ currentPath, activeHash, onNavigate }: HeaderProps) {
  return (
    <>
      {/* Top Institutional Contact Strip */}
      <div className="bg-[#041326] text-white border-b border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs">
          <div className="flex items-center gap-2 text-[#CBD5E1]">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
            <span>{MRC_CONTACT.cityRegion}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={MRC_CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 text-[#E2E8F0] hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
              <span className="break-all sm:break-normal">{MRC_CONTACT.email}</span>
            </a>

            <span className="hidden sm:inline text-white/25" aria-hidden="true">
              |
            </span>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E2E8F0] hover:text-white transition-colors whitespace-nowrap"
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
