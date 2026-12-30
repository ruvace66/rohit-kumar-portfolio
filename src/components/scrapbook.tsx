import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

export function FadeIn({
  children,
  delay = 0,
  y = 28,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function DoodleStar({ className = '', color = '#FACC15' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M20 3 L24 15 L37 15 L27 23 L31 36 L20 28 L9 36 L13 23 L3 15 L16 15 Z"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleArrow({ className = '', color = '#171717' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 60" className={className} aria-hidden="true">
      <path
        d="M6 10 C 40 5, 70 20, 86 44"
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M74 40 L87 46 L82 32"
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleCircle({ className = '', color = '#FF7043' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 80 40" className={className} aria-hidden="true">
      <ellipse
        cx="40"
        cy="20"
        rx="34"
        ry="14"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        transform="rotate(-4 40 20)"
      />
    </svg>
  );
}

export function DoodleScribble({ className = '', color = '#8B5CF6' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 24" className={className} aria-hidden="true">
      <path
        d="M4 14 Q 14 4, 24 14 T 44 14 T 64 14 T 84 14 T 104 14 T 118 12"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Tape({ className = '', angle = -4 }: { className?: string; angle?: number }) {
  return <span aria-hidden="true" className={`tape ${className}`} style={{ transform: `rotate(${angle}deg)` }} />;
}

export function Sticker({
  children,
  className = '',
  rotation = 0,
  color = '#FF7043',
}: {
  children: ReactNode;
  className?: string;
  rotation?: number;
  color?: string;
}) {
  return (
    <motion.span
      whileHover={{ scale: 1.12, rotate: rotation + 6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      style={{ rotate: rotation, backgroundColor: color }}
      className={`inline-flex select-none items-center gap-1 rounded-full px-3 py-1 font-mono text-[11px] font-medium text-white shadow-sticker ${className}`}
    >
      {children}
    </motion.span>
  );
}

export function StickyNote({
  children,
  className = '',
  rotation = 2,
  color = '#FDE68A',
}: {
  children: ReactNode;
  className?: string;
  rotation?: number;
  color?: string;
}) {
  return (
    <div
      style={{ backgroundColor: color, rotate: `${rotation}deg` }}
      className={`relative px-5 py-4 font-hand text-xl leading-snug text-charcoal shadow-paper transition-transform duration-300 hover:scale-[1.03] hover:rotate-0 ${className}`}
    >
      {children}
    </div>
  );
}
