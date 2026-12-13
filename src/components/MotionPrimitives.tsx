import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface AnimatedCounterProps {
  target: number;
  durationMs?: number;
  className?: string;
  suffix?: string;
}

export function AnimatedCounter({
  target,
  durationMs = 1200,
  className = '',
  suffix = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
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

export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  strength = 0.16,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.5 });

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
      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.25 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  eager?: boolean;
}

/**
 * Editorial clip-path image reveal (950ms) respecting prefers-reduced-motion.
 */
export function ImageReveal({
  children,
  className = '',
  delay = 0,
  eager = false,
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (eager) {
    return (
      <motion.div
        initial={{ opacity: 0, clipPath: 'inset(0 0 10% 0)' }}
        animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 0.95, delay, ease: [0.16, 1, 0.3, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(0 0 10% 0)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.95, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
