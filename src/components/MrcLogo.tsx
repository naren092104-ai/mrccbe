import { useState } from 'react';
import { MRC_ASSETS } from '../lib/constants';

interface MrcLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onDark?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-10 h-10',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
} as const;

export function MrcLogo({
  size = 'md',
  onDark = false,
  className = '',
}: MrcLogoProps) {
  const [src, setSrc] = useState<string>(MRC_ASSETS.logo);

  return (
    <div
      className={`${SIZE_CLASSES[size]} rounded-full overflow-hidden shrink-0 bg-[#061D35] ${
        onDark
          ? 'ring-1 ring-white/25'
          : 'ring-1 ring-[#092D50]/20'
      } ${className}`}
    >
      <img
        src={src}
        alt="Materials Research Center (MRC), Coimbatore — Official Emblem"
        onError={() => {
          if (src !== MRC_ASSETS.logoFallback) {
            setSrc(MRC_ASSETS.logoFallback);
          }
        }}
        className="w-full h-full object-cover block"
        decoding="async"
      />
    </div>
  );
}
