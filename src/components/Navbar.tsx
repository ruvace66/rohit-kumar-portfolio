import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useTheme } from '@/hooks/useTheme';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

const sectionIds = links.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-3 z-[80] flex justify-center px-4"
      >
        <nav
          aria-label="Main navigation"
          className={`flex w-full max-w-4xl items-center justify-between gap-2 rounded-full border border-line bg-paper-2/90 shadow-paper backdrop-blur-md transition-all duration-300 ${
            scrolled ? 'px-4 py-2' : 'px-5 py-3'
          }`}
        >
          <button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-2 font-grotesk text-lg font-bold tracking-tight text-ink"
            aria-label="Back to top"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-charcoal font-mono text-xs text-cream-100">
              RK
            </span>
            <span className="hidden sm:inline">
              Rohit<span className="text-brand-orange">.</span>
            </span>
          </button>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    active === link.id ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-coral/15 ring-1 ring-brand-orange/30"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft transition-all duration-300 hover:rotate-12 hover:bg-brand-yellow/20 hover:text-ink"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid place-items-center"
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href="/resume.pdf"
              download
              onClick={(e) => {
                // Placeholder target: resume.pdf is not shipped yet.
                e.preventDefault();
                alert('Resume coming soon — a downloadable PDF will be linked here.');
              }}
              className="hidden items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-ink-soft transition-all duration-200 hover:border-brand-orange/50 hover:text-ink sm:flex"
            >
              <Download size={14} />
              Resume
            </a>

            <button
              onClick={() => scrollTo('contact')}
              className="hidden rounded-full bg-gradient-coral px-4 py-1.5 text-sm font-semibold text-white shadow-sticker transition-transform duration-200 hover:scale-105 md:block"
            >
              Let's Talk
            </button>

            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] bg-charcoal/40 backdrop-blur-sm md:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-24 rounded-3xl border border-line bg-paper-2 p-5 shadow-paper-lg"
            >
              <ul className="flex flex-col gap-1">
                {links.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ x: -12, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <button
                      onClick={() => scrollTo(link.id)}
                      className={`w-full rounded-2xl px-4 py-3 text-left font-grotesk text-lg font-semibold transition-colors ${
                        active === link.id ? 'bg-gradient-coral/15 text-ink' : 'text-ink-soft hover:bg-line/20'
                      }`}
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-4 flex gap-2 border-t border-line pt-4">
                <a
                  href="/resume.pdf"
                  download
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    alert('Resume coming soon — a downloadable PDF will be linked here.');
                  }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-sm font-medium text-ink-soft"
                >
                  <Download size={15} />
                  Resume
                </a>
                <button
                  onClick={() => scrollTo('contact')}
                  className="flex-1 rounded-full bg-gradient-coral px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Let's Talk
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
