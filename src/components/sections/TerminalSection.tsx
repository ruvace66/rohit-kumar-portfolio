import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { DoodleStar, Tape } from '@/components/scrapbook';
import { profile, projects } from '@/data/content';

interface Line {
  type: 'input' | 'output';
  text: string;
}

const helpText = [
  'Available commands:',
  '  whoami    — who is this guy?',
  '  about     — a short intro',
  '  skills    — my tech stack',
  '  projects  — things I have built',
  '  contact   — how to reach me',
  '  clear     — wipe the screen',
];

const commandOutput: Record<string, string[]> = {
  whoami: [
    'Rohit Kumar',
    'Full Stack Developer',
    'MERN Stack Development',
    'Building modern web applications.',
  ],
  about: [
    "I'm Rohit Kumar, a Full Stack Developer focused on",
    'building modern and responsive web applications.',
    'Trained in full stack web development at Dice Academy,',
    'working across React frontends and Node.js backends.',
  ],
  skills: [
    'Frontend  →  HTML5, CSS3, JavaScript, React.js, Tailwind CSS',
    'Backend   →  Node.js, Express.js, REST APIs',
    'Database  →  MongoDB, Mongoose',
    'Tools     →  Git, GitHub, VS Code, Vite',
  ],
  projects: [
    '[01] Crumb & Co. — bakery website (React.js)',
    '     → ' + (projects[0].liveUrl ?? ''),
    '[02] Workora — MERN job portal (collaborative, frontend)',
    '     → https://github.com/parthbhat-stack08/Workora',
    "Tip: type 'contact' to get in touch.",
  ],
  contact: [
    'Email     → ' + profile.email,
    'Phone     → ' + profile.phone,
    'GitHub    → ' + profile.github,
    'LinkedIn  → ' + profile.linkedin,
  ],
};

function highlight(line: string, isInput: boolean) {
  if (isInput) return <span className="text-cream-100">{line}</span>;
  if (line.trim().startsWith('→')) {
    return <span className="text-brand-cyan">{line}</span>;
  }
  if (line.startsWith('  ')) return <span className="text-brand-yellow">{line}</span>;
  if (line.includes('→')) {
    const [label, value] = line.split('→');
    return (
      <>
        <span className="text-white/60">{label}</span>
        <span className="text-brand-mint">→</span>
        <span className="text-cream-100">{value}</span>
      </>
    );
  }
  if (line.startsWith('[') || line.startsWith('Tip:')) return <span className="text-brand-pink">{line}</span>;
  return <span className="text-cream-100/90">{line}</span>;
}

export default function TerminalSection() {
  const [lines, setLines] = useState<Line[]>([
    { type: 'output', text: 'Welcome to rohit@dev — mini terminal.' },
    { type: 'output', text: "Type 'help' to see available commands." },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [booted, setBooted] = useState(false);
  const bootText = 'rohit@dev:~$ help';
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Boot typing animation: types "help" once on scroll into view.
  useEffect(() => {
    if (reduce) {
      setBooted(true);
      return;
    }
    const el = scrollRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || booted) return;
        let i = 0;
        const t = setInterval(() => {
          i += 1;
          setInput(bootText.slice(0, i));
          if (i >= bootText.length) {
            clearInterval(t);
            setTimeout(() => {
              setInput('');
              setBooted(true);
            }, 600);
          }
        }, 70);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [booted, reduce]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const next: Line[] = [{ type: 'input', text: cmd }];
    const key = cmd.toLowerCase();

    if (key === 'clear') {
      setLines([]);
      setHistory((h) => [cmd, ...h]);
      setHistoryIndex(-1);
      return;
    }
    if (key === 'help') {
      next.push(...helpText.map((t) => ({ type: 'output' as const, text: t })));
    } else if (commandOutput[key]) {
      next.push(...commandOutput[key].map((t) => ({ type: 'output' as const, text: t })));
    } else {
      next.push({
        type: 'output',
        text: `command not found: ${cmd} — type 'help' to see available commands.`,
      });
    }
    setLines((l) => [...l, ...next]);
    setHistory((h) => [cmd, ...h]);
    setHistoryIndex(-1);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
        return;
      }
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setInput(history[next]);
    }
  };

  return (
    <section id="terminal" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5">
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="font-hand text-2xl text-brand-yellow">play around</span>
          <h2 className="mt-1 font-grotesk text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Try the{' '}
            <span className="bg-gradient-cyan gradient-text">terminal.</span>
          </h2>
          <p className="mt-3 max-w-sm text-ink-soft">
            A tiny shell that knows a bit about me. Type a command and press Enter.
          </p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative rot-neg-1"
        >
          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className="h-80 overflow-y-auto rounded-3xl border border-white/10 bg-charcoal p-5 font-mono text-[13px] leading-relaxed shadow-paper-lg sm:text-sm"
            role="log"
            aria-live="polite"
            aria-label="Interactive terminal"
          >
            {lines.map((line, i) => (
              <div key={i} className="whitespace-pre-wrap break-words">
                {line.type === 'input' ? (
                  <span>
                    <span className="text-brand-mint">rohit@dev:~$ </span>
                    {highlight(line.text, true)}
                  </span>
                ) : (
                  <span className="text-white/80">{highlight(line.text, false)}</span>
                )}
              </div>
            ))}
            <div className="mt-1 flex items-center">
              <span className="shrink-0 text-brand-mint">rohit@dev:~$&nbsp;</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                aria-label="Terminal command input"
                autoComplete="off"
                spellCheck="false"
                className="w-full bg-transparent text-cream-100 caret-transparent outline-none"
              />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none -mt-[1.1em] ml-[7.2em] inline-block h-[1.1em] w-[7px] animate-blink bg-brand-orange sm:ml-[8em]"
            />
          </div>

          <Tape className="-top-2.5 right-10" angle={7} />
          <DoodleStar className="absolute -left-3 -top-4 h-8 w-8" color="#22D3EE" />
        </motion.div>

        <div className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Quick terminal commands">
          {['whoami', 'about', 'skills', 'projects', 'contact', 'help', 'clear'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => {
                runCommand(cmd);
                inputRef.current?.focus();
              }}
              className="rounded-full border border-line bg-card px-3.5 py-1.5 font-mono text-xs text-ink-soft shadow-sticker transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-orange/50 hover:text-ink"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
