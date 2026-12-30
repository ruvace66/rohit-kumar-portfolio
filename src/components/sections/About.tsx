
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Code2, Compass, Sparkles } from 'lucide-react';
import { DoodleScribble, DoodleStar, StickyNote, Tape } from '@/components/scrapbook';
import { profile } from '@/data/content';

function PhotoCard() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, rotate: -6, y: 30 }}
      whileInView={{ opacity: 1, rotate: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-64 sm:w-72"
    >
      <div className="rot-neg-2 rounded-2xl border border-line bg-card p-3 shadow-paper-lg">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-cyan/10">
          <img
            src="/images/rohit.jpg"
            alt="Rohit Kumar - Full Stack Developer"
            className="h-full w-full object-cover object-center"
          />

          <span className="absolute bottom-3 right-3 rounded-full bg-charcoal px-2.5 py-1 font-mono text-[10px] text-cream-100">
            RK
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between px-1 pb-1">
          <p className="font-grotesk text-sm font-bold text-ink">
            Rohit Kumar
          </p>
          <p className="font-mono text-[10px] text-ink-muted">
            Turning Ideas into Code
          </p>
        </div>
      </div>

      <Tape className="-top-2.5 left-1/2 -translate-x-1/2" angle={-3} />
      <DoodleStar className="absolute -right-4 -top-5 h-9 w-9" color="#FACC15" />
    </motion.div>
  );
}

function InfoCard({
  icon,
  title,
  text,
  accent,
  rotation,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  accent: string;
  rotation: number;
}) {
  return (
    <motion.div
      style={{ rotate: rotation }}
      whileHover={{ rotate: 0, y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="relative rounded-2xl border border-line bg-card p-5 shadow-paper"
    >
      <div
        className="mb-3 grid h-10 w-10 place-items-center rounded-xl text-white"
        style={{ backgroundColor: accent }}
      >
        {icon}
      </div>

      <h3 className="font-grotesk text-base font-bold text-ink">
        {title}
      </h3>

      <p className="mt-1 text-sm leading-relaxed text-ink-soft">
        {text}
      </p>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="font-hand text-2xl text-brand-orange">
            a quick intro
          </span>

          <h2 className="mt-1 max-w-2xl font-grotesk text-4xl font-bold tracking-tight text-ink md:text-5xl">
            A little about the{' '}
            <span className="relative inline-block font-serif italic">
              <span className="bg-gradient-sunset gradient-text">
                person
              </span>
              <DoodleScribble
                className="absolute -bottom-2 left-0 w-full"
                color="#FACC15"
              />
            </span>{' '}
            behind the code.
          </h2>
        </div>

        <div className="grid items-center gap-12 md:grid-cols-[auto_1fr]">
          <PhotoCard />

          <div className="max-w-2xl">
            <p className="text-lg leading-[1.8] text-ink-soft md:text-xl">
              I'm Rohit Kumar, a Full Stack Developer focused on building modern and responsive web
              applications. I enjoy working across the{' '}
              <strong className="font-semibold text-brand-orange">
                frontend
              </strong>{' '}
              and the{' '}
              <strong className="font-semibold text-brand-purple">
                backend
              </strong>
              , exploring new technologies and turning creative ideas into functional products.
            </p>

            <p className="mt-5 text-lg leading-[1.8] text-ink-soft md:text-xl">
              I'm continuously improving my development skills through{' '}
              <span className="relative font-semibold text-ink">
                practical projects
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0.5 -z-10 h-2.5 bg-brand-yellow/40"
                />
              </span>{' '}
              and hands-on learning.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <InfoCard
                icon={<BookOpen size={19} />}
                title="Dice Academy"
                text="Full Stack Web Development training — learning the MERN stack end to end."
                accent="#FF7043"
                rotation={-1.2}
              />

              <InfoCard
                icon={<Code2 size={19} />}
                title="Full Stack Focus"
                text="Building both polished frontends and functional backend systems."
                accent="#8B5CF6"
                rotation={1.2}
              />

              <InfoCard
                icon={<Sparkles size={19} />}
                title="Creative Coding"
                text="Enjoying the craft of turning ideas into interactive experiences."
                accent="#22D3EE"
                rotation={1}
              />

              <InfoCard
                icon={<Compass size={19} />}
                title="Always Exploring"
                text="Learning new tools and technologies through hands-on projects."
                accent="#6EE7B7"
                rotation={-1}
              />
            </div>

            <div className="mt-8 flex items-center gap-4">
              <StickyNote rotation={-2} className="shrink-0">
                Always learning. Always building.
              </StickyNote>

              <svg
                viewBox="0 0 90 40"
                className="hidden w-20 shrink-0 sm:block"
                aria-hidden="true"
              >
                <path
                  d="M4 8 C 30 4, 55 14, 78 30"
                  fill="none"
                  stroke="var(--ink-muted)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M66 26 L 80 32 L 74 18"
                  fill="none"
                  stroke="var(--ink-muted)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <p className="font-mono text-xs text-ink-muted">
                {profile.training.split(' — ')[0]} · Full Stack Web Development
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
