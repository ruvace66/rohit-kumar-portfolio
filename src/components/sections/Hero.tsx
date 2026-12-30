import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DoodleArrow, DoodleCircle, DoodleStar, Sticker, Tape } from '@/components/scrapbook';
import { profile } from '@/data/content';

const rotatingLines = [
  'I build digital experiences.',
  'I turn ideas into code.',
  'I create things that work.',
];
<div className="relative grid grid-cols-2 gap-4" aria-hidden="true"></div>
function AnimatedLine() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setText(rotatingLines[0]);
      return;
    }
    const current = rotatingLines[index];
    if (!deleting && text === current) {
      const pause = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(pause);
    }
    if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % rotatingLines.length);
      return;
    }
    const t = setTimeout(
      () => {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      },
      deleting ? 30 : 65
    );
    return () => clearTimeout(t);
  }, [text, deleting, index, reduce]);

  return (
    <span className="font-serif italic text-brand-purple dark:text-brand-cyan">
      {text}
      <span className="animate-blink text-brand-orange">|</span>
    </span>
  );
}

function LetterReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-flex">
      {text.split('').map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          initial={reduce ? false : { y: 60, opacity: 0, rotate: 8 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ delay: delay + i * 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function TerminalCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-charcoal shadow-paper-lg dark:border-white/10">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-2 font-mono text-[10px] text-white/40">rohit@dev ~ zsh</span>
      </div>
      <div className="space-y-1.5 p-4 font-mono text-[12px] leading-relaxed sm:text-[13px]">
        <p>
          <span className="text-brand-mint">const</span>{' '}
          <span className="text-brand-cyan">developer</span>{' '}
          <span className="text-white/60">=</span>{' '}
          <span className="text-brand-yellow">&quot;Rohit&quot;</span>
          <span className="text-white/60">;</span>
        </p>
        <p>
          <span className="text-brand-pink">console</span>
          <span className="text-white/60">.</span>
          <span className="text-brand-cyan">log</span>
          <span className="text-white/60">(</span>
          <span className="text-brand-yellow">&quot;Hello World&quot;</span>
          <span className="text-white/60">);</span>
        </p>
        <p className="text-white/40">// npm run build — ready</p>
      </div>
    </div>
  );
}

function MiniBrowser() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-paper">
      <div className="flex items-center gap-1.5 border-b border-line bg-paper-2 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
        <span className="ml-2 flex-1 rounded-full bg-line/40 px-2 py-0.5 font-mono text-[9px] text-ink-muted">
          rohitkumar.dev
        </span>
      </div>
      <div className="space-y-2 p-3">
        <div className="h-2.5 w-3/4 rounded-full bg-gradient-coral" />
        <div className="h-2 w-full rounded-full bg-line/60" />
        <div className="h-2 w-5/6 rounded-full bg-line/60" />
        <div className="flex gap-1.5 pt-1">
          <div className="h-6 w-14 rounded-md bg-brand-cyan/60" />
          <div className="h-6 w-14 rounded-md bg-brand-purple/50" />
          <div className="h-6 w-14 rounded-md bg-brand-pink/50" />
        </div>
      </div>
    </div>
  );
}

function Keycap({ label, color }: { label: string; color: string }) {
  return (
    <div
      className="grid h-11 w-11 place-items-center rounded-xl font-mono text-sm font-bold text-white shadow-[0_4px_0_rgba(0,0,0,0.25)] transition-transform duration-200 hover:-translate-y-1"
      style={{ backgroundColor: color }}
    >
      {label}
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  const floatAnim = (delay: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -12, 0], rotate: [0, 2, 0] },
          transition: { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' as const },
        };

  return (
    <section id="home" className="paper-texture bg-dots relative overflow-hidden pb-20 pt-28 md:pt-36">
      <div
        aria-hidden="true"
        className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-orange/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 top-1/2 h-80 w-80 rounded-full bg-brand-purple/15 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="mb-6 inline-flex rotate-[-1.5deg] items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-ink-soft shadow-sticker"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-mint opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-mint" />
            </span>
            Hey there! I'm Rohit <span aria-hidden="true">👋</span>
          </motion.div>

          <h1 className="font-grotesk text-[clamp(3.2rem,9vw,6.5rem)] font-bold leading-[0.95] tracking-tight text-ink">
            <LetterReveal text="ROHIT" delay={1.55} />
            <br />
            <span className="bg-gradient-tri gradient-text">
              <LetterReveal text="KUMAR." delay={1.8} />
            </span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.5 }}
            className="mt-5 text-2xl font-medium text-ink md:text-3xl"
          >
            FULL STACK DEVELOPER
            <br />
            <AnimatedLine />
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.35, duration: 0.5 }}
            className="mt-6 max-w-lg text-base leading-[1.7] text-ink-soft md:text-lg"
          >
            I'm Rohit Kumar, a Full Stack Developer passionate about building modern web applications.
            I enjoy creating beautiful frontend experiences and developing functional backend systems
            that bring ideas to life.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.5 }}
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {['MERN STACK', 'WEB DEVELOPMENT', 'CREATIVE CODING'].map((tag, i) => (
              <Sticker
                key={tag}
                rotation={i % 2 === 0 ? -2 : 2}
                color={['#FF7043', '#8B5CF6', '#22D3EE'][i]}
              >
                {tag}
              </Sticker>
            ))}
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.65, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 font-semibold text-cream-100 shadow-paper transition-transform duration-200 hover:scale-[1.03] dark:bg-cream-100 dark:text-charcoal"
            >
              Explore My Projects
              <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal/80 px-6 py-[10px] font-semibold text-ink transition-all duration-200 hover:bg-brand-yellow/25 dark:border-cream-100/70"
            >
              Let's Connect
            </a>
            <div className="ml-1 flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-soft transition-all hover:-translate-y-1 hover:text-ink"
              >
                <Github size={17} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-soft transition-all hover:-translate-y-1 hover:text-ink"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-soft transition-all hover:-translate-y-1 hover:text-ink"
              >
                <Mail size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md md:max-w-none"
        >
          <div className="relative grid grid-cols-2 gap-4" aria-hidden="true">
            <motion.div {...floatAnim(0)} className="relative">
              <div className="rot-neg-2 relative rounded-2xl border border-line bg-card p-2 shadow-paper">
                <MiniBrowser />
              </div>
              <Tape className="-top-2.5 left-6" angle={-8} />
              <Sticker className="absolute -bottom-3 -right-2" rotation={4} color="#22D3EE">
                React.js
              </Sticker>
            </motion.div>

            <motion.div {...floatAnim(0.8)} className="relative pt-6">
              <TerminalCard />
              <DoodleStar className="absolute -top-2 -right-2 h-8 w-8" color="#FACC15" />
            </motion.div>

            <motion.div {...floatAnim(1.4)} className="relative">
              <div className="rot-1 flex gap-2 rounded-2xl border border-line bg-card p-3 shadow-paper">
                <Keycap label="{' }'" color="#171717" />
                <Keycap label="</>" color="#FF7043" />
              </div>
              <DoodleArrow className="absolute -bottom-6 left-8 w-16 text-ink" color="currentColor" />
            </motion.div>

            <motion.div {...floatAnim(0.4)} className="relative pt-2">
              <div className="rot-2 rounded-2xl border border-line bg-card p-3 shadow-paper">
                <div className="flex items-center gap-2">
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-mint/30">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                      <ellipse cx="12" cy="6" rx="7" ry="3" stroke="#6EE7B7" strokeWidth="2" />
                      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" stroke="#6EE7B7" strokeWidth="2" />
                      <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" stroke="#6EE7B7" strokeWidth="2" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold text-ink">MongoDB</p>
                    <p className="font-mono text-[9px] text-ink-muted">db.connected()</p>
                  </div>
                </div>
                <div className="mt-2 space-y-1">
                  <div className="h-1.5 w-full rounded-full bg-brand-mint/40" />
                  <div className="h-1.5 w-2/3 rounded-full bg-brand-cyan/40" />
                </div>
              </div>
              <DoodleCircle className="absolute -top-5 right-4 w-14" color="#FF7043" />
            </motion.div>
          </div>

          <motion.div {...floatAnim(2)} className="absolute -left-6 top-1/3 hidden lg:block">
            <Sticker rotation={-8} color="#F472B6">
              JavaScript
            </Sticker>
          </motion.div>
          <motion.div {...floatAnim(1)} className="absolute -right-4 bottom-8 hidden lg:block">
            <span className="font-hand text-2xl text-ink-muted">— it all starts here!</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <motion.span
          animate={reduce ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-muted"
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
