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
  return (
    <div
      className={`${SIZE_CLASSES[size]} rounded-full overflow-hidden shrink-0 bg-[#0086C9] ${
        onDark
          ? 'ring-1 ring-white/25'
          : 'ring-1 ring-[#073B70]/15'
      } ${className}`}
    >
      <img
        src={MRC_ASSETS.logo}
        alt="Materials Research Center (MRC), Coimbatore — Official Emblem"
        className="w-full h-full object-contain block"
        decoding="async"
      />
    </div>
  );
}
