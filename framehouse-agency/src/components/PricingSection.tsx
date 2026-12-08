'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle, ShieldCheck } from '@phosphor-icons/react';
import {
  AGENCY_CONFIG,
  CARE_PLAN,
  PRICING_TIERS,
  type CurrencyCode,
} from '../data/agency';
import { MagneticButton } from './MagneticButton';
import SpotlightCard from './reactbits/SpotlightCard';
import BorderGlow from './reactbits/BorderGlow';
import CountUp from './reactbits/CountUp';
import ShinyText from './reactbits/ShinyText';

interface PricingSectionProps {
  isDark: boolean;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onChoosePackage: (packageId: string) => void;
}

export function PricingSection({
  isDark,
  currency,
  onCurrencyChange,
  onChoosePackage,
}: PricingSectionProps) {
  const reduceMotion = useReducedMotion();
  const prefix = currency === 'MYR' ? 'RM ' : '$';

  const spotlightColor = isDark
    ? 'rgba(59, 130, 246, 0.22)'
    : 'rgba(29, 78, 216, 0.11)';

  return (
    <section id="pricing" className="border-t border-line py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Clear fixed pricing, zero surprises.
            </h2>
            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-ink-muted">
              Pay once for the build and own your code completely. Switch
              currencies below for local or international billing.
            </p>
          </div>

          <div
            role="group"
            aria-label="Select display currency"
            className="inline-flex self-start rounded-full border border-line bg-surface p-1 sm:self-auto"
          >
            {(['MYR', 'USD'] as const).map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onCurrencyChange(code)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    active
                      ? 'bg-accent text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {code === 'MYR' ? 'MYR (RM)' : 'USD ($)'}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {PRICING_TIERS.map((tier, index) => {
            const cardBody = (
              <div className="flex h-full flex-col justify-between p-7 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      {tier.name}
                    </h3>
                    {tier.featured && (
                      <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-medium">
                        <ShinyText
                          text="Most requested"
                          color={isDark ? '#60a5fa' : '#1d4ed8'}
                          shineColor={isDark ? '#e0f2fe' : '#93c5fd'}
                          speed={2.8}
                          disabled={Boolean(reduceMotion)}
                        />
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {tier.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-3 border-b border-line pb-6">
                    <span className="text-4xl font-semibold tracking-tight text-ink">
                      {reduceMotion ? (
                        `${prefix}${tier.priceAmount[currency].toLocaleString('en-US')}`
                      ) : (
                        <CountUp
                          key={`${tier.id}-${currency}`}
                          from={0}
                          to={tier.priceAmount[currency]}
                          prefix={prefix}
                          separator=","
                          duration={0.9}
                          mode="roll"
                          trigger="view"
                        />
                      )}
                    </span>
                    <span className="text-sm text-ink-muted">
                      one-time build
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-xs text-ink-muted">
                    {tier.turnaround}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <CheckCircle
                          size={18}
                          weight="fill"
                          className="mt-0.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <MagneticButton
                    fullWidth={true}
                    onClick={() => onChoosePackage(tier.id)}
                    className={`px-6 py-3.5 text-sm ${
                      tier.featured
                        ? 'bg-accent text-white hover:bg-accent-hover'
                        : 'border border-line bg-surface-subtle text-ink hover:border-accent hover:text-accent'
                    }`}
                  >
                    {AGENCY_CONFIG.primaryCtaLabel}
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>
            );

            return (
              <motion.div
                key={tier.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={tier.featured ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                {tier.featured ? (
                  <BorderGlow
                    backgroundColor={isDark ? '#141820' : '#ffffff'}
                    glowColor="217 91 60"
                    colors={['#2563eb', '#38bdf8', '#1d4ed8']}
                    borderRadius={16}
                    glowIntensity={isDark ? 0.95 : 0.65}
                    animated={!reduceMotion}
                    className="h-full"
                  >
                    {cardBody}
                  </BorderGlow>
                ) : (
                  <SpotlightCard
                    theme={isDark ? 'dark' : 'light'}
                    spotlightColor={spotlightColor}
                    borderGlow={0.85}
                    className="h-full !rounded-2xl !p-0"
                  >
                    {cardBody}
                  </SpotlightCard>
                )}
              </motion.div>
            );
          })}
        </div>

        <SpotlightCard
          theme={isDark ? 'dark' : 'light'}
          spotlightColor={spotlightColor}
          borderGlow={0.7}
          className="mt-6 !rounded-2xl !p-6 sm:!p-7"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <ShieldCheck
                size={26}
                weight="regular"
                className="mt-0.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-semibold text-ink">
                  {CARE_PLAN.name}
                </h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-muted">
                  {CARE_PLAN.summary}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <span className="font-mono text-base font-semibold text-ink">
                {reduceMotion ? (
                  `${prefix}${CARE_PLAN.priceAmount[currency]} / month`
                ) : (
                  <CountUp
                    key={`care-${currency}`}
                    from={0}
                    to={CARE_PLAN.priceAmount[currency]}
                    prefix={prefix}
                    suffix=" / month"
                    duration={0.8}
                    mode="roll"
                    trigger="view"
                  />
                )}
              </span>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
