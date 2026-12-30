import { motion, useReducedMotion } from 'framer-motion';
import { Database, LayoutTemplate, Server, Wrench } from 'lucide-react';
import { DoodleStar, Sticker, Tape } from '@/components/scrapbook';
import { skillCategories, type SkillCategory } from '@/data/content';

const icons = {
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  wrench: Wrench,
} as const;

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const reduce = useReducedMotion();
  const Icon = icons[category.icon];

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 40, rotate: index % 2 === 0 ? -2 : 2 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className={`relative rounded-3xl border border-line bg-card p-6 shadow-paper ${category.rotation}`}
    >
      <Tape className="-top-2.5 left-1/2 -translate-x-1/2" angle={index % 2 === 0 ? -5 : 5} />

      <div className="mb-5 flex items-center justify-between">
        <div
          className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-r text-white shadow-sticker ${category.gradient}`}
        >
          <Icon size={22} />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-muted">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="font-grotesk text-xl font-bold text-ink">{category.title}</h3>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
        {category.skills.map((skill, i) => (
          <motion.li
            key={skill.name}
            whileHover={reduce ? undefined : { scale: 1.08, rotate: i % 2 === 0 ? -3 : 3 }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
          >
            <Sticker rotation={i % 2 === 0 ? -1.5 : 1.5} color={skill.color}>
              {skill.name}
            </Sticker>
          </motion.li>
        ))}
      </ul>

      <DoodleStar
        className={`absolute h-6 w-6 ${index % 2 === 0 ? '-bottom-3 right-6' : '-top-3 right-8'}`}
        color={category.color}
      />
    </motion.article>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-paper-2 py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute right-0 top-16 h-64 w-64 rounded-full bg-brand-cyan/10 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="font-hand text-2xl text-brand-purple">tools of the trade</span>
          <h2 className="mt-1 font-grotesk text-4xl font-bold tracking-tight text-ink md:text-5xl">
            My developer{' '}
            <span className="bg-gradient-cyan gradient-text">toolkit.</span>
          </h2>
          <p className="mt-4 max-w-md text-ink-soft">
            The technologies I reach for when building modern web applications.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, i) => (
            <SkillCard key={category.id} category={category} index={i} />
          ))}
        </div>

        <p className="mt-12 text-center font-hand text-2xl text-ink-muted">
          Every skill here was earned by building something with it.
        </p>
      </div>
    </section>
  );
}
