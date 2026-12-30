import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import type { MouseEvent, ReactNode } from 'react';
import { Sticker, Tape } from '@/components/scrapbook';
import { projects, type Project } from '@/data/content';

function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function BakeryMockup() {
  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <div className="flex-1 rounded-xl bg-cream-100 p-3 shadow-inner">
          <div className="mb-2 h-14 rounded-lg bg-gradient-coral opacity-90" />
          <div className="h-2 w-3/4 rounded-full bg-charcoal/70" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-charcoal/25" />
        </div>
        <div className="flex-1 rounded-xl bg-cream-100 p-3 shadow-inner">
          <div className="mb-2 h-14 rounded-lg bg-brand-yellow/70" />
          <div className="h-2 w-3/4 rounded-full bg-charcoal/70" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-charcoal/25" />
        </div>
        <div className="hidden flex-1 rounded-xl bg-cream-100 p-3 shadow-inner sm:block">
          <div className="mb-2 h-14 rounded-lg bg-brand-pink/60" />
          <div className="h-2 w-3/4 rounded-full bg-charcoal/70" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-charcoal/25" />
        </div>
      </div>
      <div className="flex gap-2">
        {['All', 'Cakes', 'Breads', 'Cookies'].map((f, i) => (
          <span
            key={f}
            className={`rounded-full px-3 py-1 font-mono text-[9px] font-medium ${
              i === 0 ? 'bg-charcoal text-cream-100' : 'bg-charcoal/10 text-charcoal'
            }`}
          >
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}

function WorkoraMockup() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-lg bg-charcoal px-3 py-2">
        <div className="h-2 w-12 rounded-full bg-cream-100/80" />
        <div className="flex gap-2">
          <span className="h-2 w-8 rounded-full bg-cream-100/30" />
          <span className="h-2 w-8 rounded-full bg-cream-100/30" />
          <span className="h-4 w-12 rounded-full bg-brand-purple" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-cream-100 p-3">
          <div className="mb-1.5 flex items-center gap-1.5">
            <span className="h-4 w-4 rounded-full bg-brand-purple/50" />
            <div className="h-2 w-16 rounded-full bg-charcoal/60" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-full bg-charcoal/20" />
            <div className="h-1.5 w-5/6 rounded-full bg-charcoal/20" />
            <div className="h-1.5 w-2/3 rounded-full bg-charcoal/20" />
          </div>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded bg-brand-purple/15 px-1.5 py-0.5 font-mono text-[8px] text-charcoal">
              React
            </span>
            <span className="rounded bg-brand-mint/25 px-1.5 py-0.5 font-mono text-[8px] text-charcoal">
              Node
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {['Frontend Dev', 'Recruiter UI'].map((r, i) => (
            <div key={r} className="rounded-lg border-2 border-dashed border-brand-purple/40 bg-brand-purple/5 p-2">
              <div className="h-1.5 w-3/4 rounded-full bg-charcoal/50" />
              <div className="mt-1 h-1.5 w-1/2 rounded-full bg-charcoal/20" />
              <div className="sr-only">{r}</div>
              <div className="sr-only">{i}</div>
            </div>
          ))}
          <div className="rounded-lg bg-brand-purple/90 px-2 py-1.5 text-center font-mono text-[8px] font-bold text-white">
            Apply Now
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectShowcase({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const isBakery = project.id === 'crumb-co';

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`grid items-center gap-10 lg:grid-cols-2 ${index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
    >
      <TiltCard className="relative group">
        <div
          className="relative overflow-hidden rounded-3xl border border-line bg-card p-2 shadow-paper-lg"
          data-cursor="view"
        >
          <div
            aria-hidden="true"
            className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${project.gradientClass} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
            style={{ padding: 2 }}
          />
          <div className="relative overflow-hidden rounded-2xl border border-line/60">
            <div className="flex items-center gap-1.5 border-b border-line bg-paper-2 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-3 flex-1 rounded-full bg-line/40 px-3 py-0.5 font-mono text-[10px] text-ink-muted">
                {isBakery ? 'crumb-and-co-two.vercel.app' : 'workora — mern job portal'}
              </span>
            </div>
            <div className="bg-cream-100 p-4 transition-transform duration-500 group-hover:scale-[1.03] dark:bg-charcoal-soft">
              {isBakery ? <BakeryMockup /> : <WorkoraMockup />}
            </div>
          </div>
          <Tape className="-top-2.5 left-10" angle={-6} />
        </div>

        <div className="pointer-events-none absolute -bottom-4 left-1/2 z-10 -translate-x-1/2 opacity-0 transition-all duration-300 group-hover:opacity-100">
          <span className="rounded-full bg-charcoal px-4 py-1.5 font-hand text-lg text-cream-100 shadow-paper dark:bg-cream-100 dark:text-charcoal">
            {isBakery ? 'fresh from the oven!' : 'job portal, mern-powered'}
          </span>
        </div>
      </TiltCard>

      <div>
        <div className="flex items-center gap-3">
          <span
            className={`bg-gradient-to-r ${project.gradientClass} bg-clip-text font-grotesk text-5xl font-bold text-transparent`}
          >
            {project.number}
          </span>
          <Sticker rotation={-2} color={project.accent}>
            {project.type}
          </Sticker>
        </div>

        <h3 className="mt-4 font-grotesk text-3xl font-bold tracking-tight text-ink md:text-4xl">
          {project.title}
        </h3>

        <p className="mt-4 leading-[1.75] text-ink-soft">{project.description}</p>

        {project.contribution && (
          <p className="mt-3 rounded-2xl border border-brand-purple/25 bg-brand-purple/5 px-4 py-3 text-sm leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">My contribution:</strong> {project.contribution}
            {' '}— a team project built with{' '}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium underline decoration-brand-purple/50 underline-offset-2 hover:text-brand-purple"
            >
              the Workora team
            </a>
            .
          </p>
        )}

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.tech.map((t, i) => (
            <li key={t}>
              <Sticker rotation={i % 2 === 0 ? -1.5 : 1.5} color={project.accent}>
                {t}
              </Sticker>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-cream-100 shadow-paper transition-transform duration-200 hover:scale-105 dark:bg-cream-100 dark:text-charcoal"
            >
              Live Website
              <ExternalLink size={15} className="transition-transform group-hover:-translate-y-0.5" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-charcoal/70 px-5 py-2 text-sm font-semibold text-ink transition-all duration-200 hover:bg-brand-cyan/20 dark:border-cream-100/60"
          >
            <Github size={15} />
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute -left-32 bottom-24 h-80 w-80 rounded-full bg-brand-pink/10 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="font-hand text-2xl text-brand-cyan">shipped & building</span>
          <h2 className="mt-1 font-grotesk text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Some things I've{' '}
            <span className="bg-gradient-coral gradient-text">built.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-24 md:gap-32">
          {projects.map((project, i) => (
            <ProjectShowcase key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
