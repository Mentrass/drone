import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Crosshair reticle that follows the pointer with a spring and scales up
 * over interactive elements. Overlay only — the native cursor stays visible.
 * Hidden on touch devices and when reduced motion is preferred.
 */
export default function Cursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 550, damping: 45, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 550, damping: 45, mass: 0.4 });

  useEffect(() => {
    if (reducedMotion) return;
    const coarse = window.matchMedia('(pointer: coarse)');
    if (coarse.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      setHovered(!!t?.closest?.('a, button, [data-cursor]'));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="relative -translate-x-1/2 -translate-y-1/2 w-7 h-7"
        animate={{ scale: hovered ? 1.9 : 1, opacity: visible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        <span className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-amber" />
        <span className="absolute top-1/2 left-0 -translate-y-1/2 h-px w-full bg-amber" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-amber" />
      </motion.div>
    </motion.div>
  );
}
