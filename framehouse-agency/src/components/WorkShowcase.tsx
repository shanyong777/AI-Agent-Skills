'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle, X } from '@phosphor-icons/react';
import {
  AGENCY_CONFIG,
  SHOWCASE_BUILDS,
  type ShowcaseBuild,
} from '../data/agency';
import { MagneticButton } from './MagneticButton';
import SpotlightCard from './reactbits/SpotlightCard';
import GlareHover from './reactbits/GlareHover';

interface WorkShowcaseProps {
  isDark: boolean;
  onSelectProjectContext: (contextNote: string) => void;
}

export function WorkShowcase({
  isDark,
  onSelectProjectContext,
}: WorkShowcaseProps) {
  const [activeBuild, setActiveBuild] = useState<ShowcaseBuild | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeBuild) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveBuild(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeBuild]);

  const [leadBuild, secondBuild, thirdBuild] = SHOWCASE_BUILDS;

  const spotlightColor = isDark
    ? 'rgba(59, 130, 246, 0.22)'
    : 'rgba(29, 78, 216, 0.11)';

  const handleRequestSimilar = (build: ShowcaseBuild) => {
    onSelectProjectContext(
      `Interested in a website similar to ${build.client} (${build.category}).`
    );
    setActiveBuild(null);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <section id="work" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Selected builds
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink-muted">
            Three sample studio concepts demonstrating how we structure local
            business websites for speed, clarity, and direct inquiries.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard
              theme={isDark ? 'dark' : 'light'}
              spotlightColor={spotlightColor}
              borderGlow={0.85}
              spotlightSize={420}
              className="!rounded-2xl !p-5 sm:!p-7"
            >
              <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <GlareHover
                    width="100%"
                    height="auto"
                    background="transparent"
                    borderRadius="14px"
                    borderColor={isDark ? '#252c38' : '#dde2e9'}
                    glareColor={isDark ? '#93c5fd' : '#ffffff'}
                    glareOpacity={0.24}
                    variant="streak"
                    rimGlint={true}
                  >
                    <img
                      src={leadBuild.image}
                      alt={leadBuild.imageAlt}
                      width={1200}
                      height={800}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </GlareHover>
                </div>

                <div className="lg:col-span-5 lg:pl-2">
                  <p className="font-mono text-xs text-ink-muted">
                    {leadBuild.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                    {leadBuild.client}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">
                    {leadBuild.summary}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
                    <div>
                      <dt className="text-ink-muted">Turnaround</dt>
                      <dd className="mt-1 font-medium text-ink">
                        {leadBuild.turnaround}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">Deployment</dt>
                      <dd className="mt-1 font-medium text-ink">
                        Cloudflare Pages
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setActiveBuild(leadBuild)}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface-subtle px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      Inspect breakdown
                      <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </SpotlightCard>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {[
              { build: secondBuild, colSpan: 'lg:col-span-7' },
              { build: thirdBuild, colSpan: 'lg:col-span-5' },
            ].map(({ build, colSpan }, idx) => (
              <motion.div
                key={build.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={colSpan}
              >
                <SpotlightCard
                  theme={isDark ? 'dark' : 'light'}
                  spotlightColor={spotlightColor}
                  borderGlow={0.85}
                  spotlightSize={360}
                  className="h-full !rounded-2xl !p-5 sm:!p-6"
                >
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <GlareHover
                        width="100%"
                        height="auto"
                        background="transparent"
                        borderRadius="14px"
                        borderColor={isDark ? '#252c38' : '#dde2e9'}
                        glareColor={isDark ? '#93c5fd' : '#ffffff'}
                        glareOpacity={0.22}
                        variant="streak"
                        rimGlint={true}
                      >
                        <img
                          src={build.image}
                          alt={build.imageAlt}
                          width={1200}
                          height={800}
                          loading="lazy"
                          className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </GlareHover>

                      <p className="mt-5 font-mono text-xs text-ink-muted">
                        {build.category}
                      </p>
                      <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-ink">
                        {build.client}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {build.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                      <span className="font-mono text-xs text-ink-muted">
                        {build.turnaround}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveBuild(build)}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent-soft active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        Inspect breakdown
                        <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeBuild && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setActiveBuild(null)}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="build-modal-title"
              initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="z-50 max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-accent">
                    {activeBuild.category}
                  </p>
                  <h3
                    id="build-modal-title"
                    className="mt-1 text-2xl font-semibold tracking-tight text-ink"
                  >
                    {activeBuild.client}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveBuild(null)}
                  aria-label="Close breakdown modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface-subtle text-ink hover:bg-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <X size={18} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-line">
                <img
                  src={activeBuild.image}
                  alt={activeBuild.imageAlt}
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>

              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                {activeBuild.outcome}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl bg-surface-subtle p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-ink-muted">Stack</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {activeBuild.stack}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    Typical build window
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {activeBuild.turnaround}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-ink">
                  Included deliverables
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeBuild.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-muted"
                    >
                      <CheckCircle
                        size={18}
                        weight="fill"
                        className="mt-0.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {activeBuild.previewHighlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="rounded-2xl border border-line p-3.5"
                  >
                    <p className="text-xs font-semibold text-ink">
                      {highlight.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {highlight.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-5">
                <button
                  type="button"
                  onClick={() => setActiveBuild(null)}
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink hover:bg-surface-subtle"
                >
                  Close
                </button>
                <MagneticButton
                  onClick={() => handleRequestSimilar(activeBuild)}
                  className="bg-accent px-5 py-2.5 text-sm text-white hover:bg-accent-hover"
                >
                  {AGENCY_CONFIG.primaryCtaLabel}
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
