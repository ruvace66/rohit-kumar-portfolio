import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper"
          exit={{ y: '-100%', transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ rotate: -8, scale: 0.8, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'backOut' }}
            className="relative bg-charcoal px-6 py-4 shadow-paper-lg"
          >
            <span className="font-grotesk text-4xl font-bold tracking-tight text-cream-100">
              RK<span className="text-brand-orange">.</span>
            </span>
            <span className="tape -top-2 left-1/2 -translate-x-1/2" />
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.9, delay: 0.3, ease: 'easeInOut' }}
            className="mt-6 h-[3px] overflow-hidden rounded-full bg-gradient-coral"
          />
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-muted">loading portfolio</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
