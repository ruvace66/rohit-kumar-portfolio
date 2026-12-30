import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/content';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="border-t border-line bg-paper py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5">
        <div className="flex flex-col items-center gap-2">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-charcoal font-grotesk text-lg font-bold text-cream-100 dark:bg-cream-100 dark:text-charcoal">
            RK
          </span>
          <p className="font-grotesk text-lg font-bold text-ink">Rohit Kumar</p>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">
            Full Stack Developer
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className="text-sm font-medium text-ink-soft transition-colors hover:text-brand-orange"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-soft transition-all duration-200 hover:-translate-y-1 hover:text-ink"
          >
            <Github size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn profile"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-soft transition-all duration-200 hover:-translate-y-1 hover:text-ink"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send an email"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-soft transition-all duration-200 hover:-translate-y-1 hover:text-ink"
          >
            <Mail size={17} />
          </a>
        </div>

        <p className="text-center font-hand text-xl text-ink-muted">
          Made with care, code & a bit of paper. <span aria-hidden="true">✦</span>
        </p>
        <p className="text-xs text-ink-muted">
          © {year} Rohit Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
