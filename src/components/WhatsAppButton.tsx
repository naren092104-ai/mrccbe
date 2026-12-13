import { getWhatsAppUrl } from '../lib/constants';

export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Materials Research Center"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 bg-[#1B873F] hover:bg-[#166F33] text-white text-sm font-medium shadow-[0_6px_20px_rgba(7,59,112,0.22)] border border-white/20 transition-colors"
    >
      {/* Official WhatsApp Glyph */}
      <svg
        viewBox="0 0 32 32"
        className="w-5 h-5 shrink-0 fill-current"
        aria-hidden="true"
      >
        <path d="M16.01 3.2C8.94 3.2 3.2 8.93 3.2 16c0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.67-1.75A12.75 12.75 0 0 0 16.01 28.8c7.07 0 12.8-5.74 12.8-12.8S23.08 3.2 16.01 3.2zm0 23.44c-1.99 0-3.94-.54-5.64-1.56l-.4-.24-3.96 1.04 1.06-3.86-.26-.41a10.57 10.57 0 0 1-1.63-5.61c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.52 3.12a10.56 10.56 0 0 1 3.11 7.51c0 5.87-4.77 10.64-10.44 10.64zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.83 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.63-.53-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.31.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
      </svg>
      <span className="hidden sm:inline whitespace-nowrap">Chat on WhatsApp</span>
      <span className="sm:hidden whitespace-nowrap text-xs">WhatsApp</span>
    </a>
  );
}
