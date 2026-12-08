'use client';

import { motion, useReducedMotion } from 'motion/react';
import {
  ChatCircleText,
  ClockCountdown,
  Devices,
  GlobeSimple,
  MagnifyingGlass,
} from '@phosphor-icons/react';
import SpotlightCard from './reactbits/SpotlightCard';
import BorderGlow from './reactbits/BorderGlow';
import ShinyText from './reactbits/ShinyText';

interface CapabilitiesBentoProps {
  isDark: boolean;
}

export function CapabilitiesBento({ isDark }: CapabilitiesBentoProps) {
  const reduceMotion = useReducedMotion();

  const spotlightColor = isDark
    ? 'rgba(59, 130, 246, 0.24)'
    : 'rgba(29, 78, 216, 0.12)';

  return (
    <section id="capabilities" className="border-t border-line py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em]">
            <ShinyText
              text="Capabilities"
              color={isDark ? '#60a5fa' : '#1d4ed8'}
              shineColor={isDark ? '#e0f2fe' : '#93c5fd'}
              speed={3.4}
              disabled={Boolean(reduceMotion)}
            />
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Everything needed to go live.
          </h2>
          <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-ink-muted">
            One technical partner handles layout design, mobile engineering,
            domain routing, and search visibility from start to launch.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 lg:col-span-7"
          >
            <SpotlightCard
              theme={isDark ? 'dark' : 'light'}
              spotlightColor={spotlightColor}
              borderGlow={0.9}
              spotlightSize={380}
              className="h-full !rounded-2xl !p-6"
            >
              <div className="grid h-full grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-6">
                  <Devices
                    size={26}
                    weight="regular"
                    className="text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                    Mobile-first responsive design
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    Most local customers open your link from Instagram or Google
                    Maps on a phone. Every button, menu, and form is tested for
                    thumb reach and fast loading.
                  </p>
                </div>
                <div className="overflow-hidden rounded-xl border border-line bg-surface-subtle sm:col-span-6">
                  <img
                    src="/images/bento-responsive.jpg"
                    alt="Smartphone and laptop displaying synchronized responsive web layouts"
                    width={900}
                    height={600}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 lg:col-span-5"
          >
            <BorderGlow
              backgroundColor="#1d4ed8"
              glowColor="205 95 75"
              colors={['#38bdf8', '#93c5fd', '#1d4ed8']}
              borderRadius={16}
              glowIntensity={0.85}
              animated={!reduceMotion}
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between p-7 text-white">
                <ClockCountdown
                  size={28}
                  weight="regular"
                  className="text-white/90"
                  aria-hidden="true"
                />
                <div className="mt-8">
                  <h3 className="text-2xl font-semibold tracking-tight text-white">
                    Five-day focused launch sprint
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/90">
                    No drawn-out agency committees or six-week timelines. You
                    review a working staging site within 48 hours and launch
                    within the week.
                  </p>
                </div>
              </div>
            </BorderGlow>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <SpotlightCard
              theme={isDark ? 'dark' : 'light'}
              spotlightColor={spotlightColor}
              borderGlow={0.85}
              className="arch-dot-grid h-full !rounded-2xl !p-6"
            >
              <GlobeSimple
                size={26}
                weight="regular"
                className="text-accent"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                Domain, DNS, and SSL setup
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                We wire up your custom domain, HTTPS security certificates, and
                global CDN deployment on Cloudflare Pages or Vercel.
              </p>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <SpotlightCard
              theme={isDark ? 'dark' : 'light'}
              spotlightColor={spotlightColor}
              borderGlow={0.85}
              className="h-full !rounded-2xl !p-6"
            >
              <MagnifyingGlass
                size={26}
                weight="regular"
                className="text-accent"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                Search engine foundations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Clean page metadata, sitemaps, social preview cards, and Google
                Search Console submission so real buyers can find you.
              </p>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <SpotlightCard
              theme={isDark ? 'dark' : 'light'}
              spotlightColor={spotlightColor}
              borderGlow={0.95}
              className="h-full !rounded-2xl !border-t-2 !border-t-accent !p-6"
            >
              <ChatCircleText
                size={26}
                weight="regular"
                className="text-accent"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                Direct lead capture
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                One-tap WhatsApp buttons, structured quote forms, and
                lightweight analytics so every visitor click turns into a real
                conversation.
              </p>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
