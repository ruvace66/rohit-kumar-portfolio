import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<'default' | 'interactive' | 'view'>('default');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 35, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 400, damping: 35, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.body.classList.add('custom-cursor');

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="view"]')) setVariant('view');
      else if (target.closest('a, button, input, textarea, select, [role="button"]')) setVariant('interactive');
      else setVariant('default');
    };

    window.addEventListener('mousemove', move, { passive: true });
    return () => {
      window.removeEventListener('mousemove', move);
      document.body.classList.remove('custom-cursor');
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = variant === 'default' ? 18 : variant === 'interactive' ? 40 : 68;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[95] flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: sx,
        y: sy,
        translateX: '-50%',
        translateY: '-50%',
        backgroundColor: '#f8f3e9',
        border: '1.5px solid rgba(255,255,255,0.9)',
      }}
      animate={{ width: size, height: size }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
    >
      {variant === 'view' && (
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-charcoal mix-blend-normal">
          View
        </span>
      )}
    </motion.div>
  );
}
