'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from '@phosphor-icons/react';
import { AGENCY_CONFIG, HERO_CONTENT } from '../data/agency';
import { MagneticButton } from './MagneticButton';
import Aurora from './reactbits/Aurora';
import BlurText from './reactbits/BlurText';
import ShinyText from './reactbits/ShinyText';
import GlareHover from './reactbits/GlareHover';

interface HeroProps {
  isDark: boolean;
}

export function Hero({ isDark }: HeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-[min(45rem,calc(100dvh-4rem))] items-center overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className={`absolute -top-32 left-1/2 h-[34rem] w-[72rem] -translate-x-1/2 rounded-full blur-3xl ${
            isDark
              ? 'bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.26)_0%,rgba(56,189,248,0.12)_45%,transparent_75%)]'
              : 'bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.14)_0%,rgba(147,197,253,0.12)_45%,transparent_75%)]'
          }`}
        />
        {!reduceMotion && (
          <Aurora
            colorStops={
              isDark
                ? ['#1d4ed8', '#38bdf8', '#1e3a8a']
                : ['#2563eb', '#93c5fd', '#dbeafe']
            }
            amplitude={1.15}
            blend={0.55}
            height={0.62}
            glow={0.9}
            layers={2}
            speed={0.55}
            opacity={isDark ? 0.72 : 0.34}
            lightMode={!isDark}
            mouseInteraction={true}
            className="h-full w-full"
          />
        )}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-canvas to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em]">
              <ShinyText
                text={HERO_CONTENT.eyebrow}
                color={isDark ? '#60a5fa' : '#1d4ed8'}
                shineColor={isDark ? '#e0f2fe' : '#93c5fd'}
                speed={3.2}
                disabled={Boolean(reduceMotion)}
              />
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight leading-[1.08] text-ink sm:text-5xl lg:text-[3.15rem]">
              {reduceMotion ? (
                HERO_CONTENT.headline
              ) : (
                <BlurText
                  text={HERO_CONTENT.headline}
                  delay={65}
                  stepDuration={0.35}
                  animateBy="words"
                  direction="bottom"
                  effect="blur"
                  trigger="load"
                  className="text-ink"
                />
              )}
            </h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-[46ch] text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              {HERO_CONTENT.subtext}
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href="#contact"
                className="bg-accent px-6 py-3.5 text-sm text-white hover:bg-accent-hover"
              >
                {AGENCY_CONFIG.primaryCtaLabel}
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href="#work"
                className="border border-line bg-surface/90 px-6 py-3.5 text-sm text-ink backdrop-blur-sm hover:bg-surface-subtle"
              >
                {AGENCY_CONFIG.secondaryCtaLabel}
                <ArrowDownRight size={16} weight="bold" aria-hidden="true" />
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            className="lg:col-span-6"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlareHover
              width="100%"
              height="auto"
              background="transparent"
              borderRadius="16px"
              borderColor={isDark ? '#252c38' : '#dde2e9'}
              glareColor={isDark ? '#93c5fd' : '#ffffff'}
              glareOpacity={isDark ? 0.24 : 0.34}
              variant="sheen"
              rimGlint={true}
              className="card-elevation"
            >
              <img
                src={HERO_CONTENT.image}
                alt={HERO_CONTENT.imageAlt}
                width={1200}
                height={900}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </GlareHover>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
