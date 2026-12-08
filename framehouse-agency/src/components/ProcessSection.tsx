'use client';

import { motion, useReducedMotion } from 'motion/react';
import { PROCESS_STAGES } from '../data/agency';

export function ProcessSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="process" className="border-t border-line py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            From first message to live URL.
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-ink-muted">
            A straightforward four-part workflow built so busy owners spend less
            time in meetings and launch sooner.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage, index) => (
            <motion.li
              key={stage.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: index * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-t border-line pt-6"
            >
              <span className="font-mono text-xs font-medium text-accent">
                {stage.duration}
              </span>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
                {stage.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {stage.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
