'use client';

import {
  siAstro,
  siCloudflare,
  siNextdotjs,
  siReact,
  siTailwindcss,
  siVercel,
} from 'simple-icons';
import LogoLoop, { type LogoItem } from './reactbits/LogoLoop';

interface StackStripProps {
  isDark: boolean;
}

const INFRASTRUCTURE_ICONS = [
  siAstro,
  siNextdotjs,
  siReact,
  siTailwindcss,
  siCloudflare,
  siVercel,
];

const LOGO_ITEMS: LogoItem[] = INFRASTRUCTURE_ICONS.map((icon) => ({
  title: icon.title,
  ariaLabel: icon.title,
  node: (
    <span className="inline-flex items-center gap-2.5 text-ink/75 transition-colors hover:text-ink">
      <svg
        role="img"
        viewBox="0 0 24 24"
        aria-label={icon.title}
        className="h-5 w-5 shrink-0 fill-current"
      >
        <path d={icon.path} />
      </svg>
      <span className="text-sm font-medium tracking-tight">{icon.title}</span>
    </span>
  ),
}));

export function StackStrip({ isDark }: StackStripProps) {
  return (
    <section
      aria-label="Deployment and framework infrastructure"
      className="border-y border-line bg-surface/50 py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-ink-muted">
          Built and deployed on modern web infrastructure
        </p>

        <div className="mt-6">
          <LogoLoop
            logos={LOGO_ITEMS}
            speed={44}
            direction="left"
            logoHeight={24}
            gap={56}
            pauseOnHover={true}
            scaleOnHover={true}
            fadeOut={true}
            fadeOutColor={isDark ? '#0c0e12' : '#f8f9fa'}
            ariaLabel="Web frameworks and deployment platforms"
          />
        </div>
      </div>
    </section>
  );
}
