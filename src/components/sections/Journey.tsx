import { motion, useReducedMotion } from 'framer-motion';
import { journeySteps } from '@/data/content';

export default function Journey() {
  const reduce = useReducedMotion();

  return (
    <section id="journey" className="relative overflow-hidden bg-paper-2 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5">
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="font-hand text-2xl text-brand-mint">the story so far</span>
          <h2 className="mt-1 font-grotesk text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Learning, building,{' '}
            <span className="bg-gradient-purple gradient-text">evolving.</span>
          </h2>
        </div>

        <ol className="relative space-y-10 pl-10 before:absolute before:left-[13px] before:top-2 before:h-[calc(100%-16px)] before:w-[3px] before:rounded-full before:bg-gradient-to-b before:from-brand-orange before:via-brand-purple before:to-brand-mint sm:pl-14">
          {journeySteps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={reduce ? false : { opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-10 top-1 grid h-7 w-7 -translate-x-[1.5px] place-items-center rounded-full border-4 border-paper-2 text-xs shadow-sticker sm:-left-14"
                style={{ backgroundColor: step.color }}
              >
                {step.icon}
              </span>

              <motion.div
                whileHover={reduce ? undefined : { rotate: -0.5, y: -3 }}
                className="rounded-2xl border border-line bg-card p-5 shadow-paper"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-grotesk text-lg font-bold text-ink">{step.title}</h3>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: step.color }}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft md:text-base">{step.detail}</p>
              </motion.div>
            </motion.li>
          ))}
        </ol>

        <p className="mt-12 text-center font-hand text-2xl text-ink-muted">
          ...and the timeline keeps growing.
        </p>
      </div>
    </section>
  );
}
