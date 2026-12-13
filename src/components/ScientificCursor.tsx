import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

/**
 * Subtle precision reticle cursor follower active only on desktop fine-pointer
 * devices and disabled when prefers-reduced-motion is set.
 */
export function ScientificCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const media = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="focus"]'
      );
      setHoverInteractive(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: hoverInteractive ? 38 : 24,
        height: hoverInteractive ? 38 : 24,
        borderColor: hoverInteractive
          ? 'rgba(34, 211, 238, 0.75)'
          : 'rgba(8, 120, 201, 0.4)',
        backgroundColor: hoverInteractive
          ? 'rgba(34, 211, 238, 0.08)'
          : 'rgba(8, 120, 201, 0)',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="fixed top-0 left-0 z-50 pointer-events-none rounded-full border mix-blend-normal flex items-center justify-center"
    >
      <span
        className={`w-1 h-1 rounded-full transition-colors duration-150 ${
          hoverInteractive ? 'bg-[#22D3EE]' : 'bg-[#0878C9]/70'
        }`}
      />
    </motion.div>
  );
}
