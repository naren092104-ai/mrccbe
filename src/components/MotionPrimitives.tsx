import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface AnimatedCounterProps {
  target: number;
  durationMs?: number;
  className?: string;
  suffix?: string;
}

/**
 * Counts smoothly from 0 to target when entering the viewport.
 * Displays the final value immediately when prefers-reduced-motion is active.
 */
export function AnimatedCounter({
  target,
  durationMs = 1400,
  className = '',
  suffix = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(target);
      return;
    }
    if (!inView) return;

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Cubic ease-out for authoritative institutional deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, durationMs, prefersReduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  ariaLabel?: string;
}

/**
 * Subtle magnetic hover pull on desktop fine-pointer devices.
 * Automatically disables transform pull for touch or reduced-motion users.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  strength = 0.22,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

interface SectionDividerProps {
  dark?: boolean;
  label?: string;
}

/**
 * Architectural hairline separator that draws smoothly across on scroll.
 */
export function SectionDivider({ dark = false, label }: SectionDividerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`relative overflow-hidden ${
        dark ? 'bg-[#041326]' : 'bg-white'
      }`}
      aria-hidden="true"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4">
        <motion.div
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className={`h-px flex-1 ${
            dark
              ? 'bg-gradient-to-r from-[#22D3EE]/50 via-[#0878C9]/40 to-white/10'
              : 'bg-gradient-to-r from-[#073B70]/40 via-[#0878C9]/30 to-[#D8E2EC]'
          }`}
        />
        {label && (
          <span
            className={`font-mono text-[10px] tracking-[0.2em] uppercase shrink-0 ${
              dark ? 'text-[#22D3EE]/70' : 'text-[#0878C9]/70'
            }`}
          >
            {label}
          </span>
        )}
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
            dark ? 'bg-[#22D3EE]' : 'bg-[#0878C9]'
          }`}
        />
      </div>
    </div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxFrame({
  children,
  className = '',
  offset = 24,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReduced ? undefined : { y }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}
