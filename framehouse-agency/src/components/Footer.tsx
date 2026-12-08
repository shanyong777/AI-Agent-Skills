import { FrameCorners } from '@phosphor-icons/react';
import { AGENCY_CONFIG } from '../data/agency';

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-ink"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white">
                <FrameCorners size={16} weight="bold" aria-hidden="true" />
              </span>
              <span className="text-base font-semibold tracking-tight">
                {AGENCY_CONFIG.brandName}
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
              Independent web design and deployment studio helping small
              businesses launch fast, dependable websites.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 text-sm">
            <div>
              <p className="font-semibold text-ink">Navigation</p>
              <ul className="mt-3 space-y-2 text-ink-muted">
                <li>
                  <a href="#work" className="hover:text-ink">
                    Selected builds
                  </a>
                </li>
                <li>
                  <a href="#capabilities" className="hover:text-ink">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-ink">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-ink">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-ink">Direct contact</p>
              <ul className="mt-3 space-y-2 text-ink-muted">
                <li>
                  <a
                    href={`mailto:${AGENCY_CONFIG.email}`}
                    className="hover:text-ink"
                  >
                    {AGENCY_CONFIG.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${AGENCY_CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-ink"
                  >
                    {AGENCY_CONFIG.whatsappDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-6 text-xs text-ink-muted">
          <p>
            Copyright {AGENCY_CONFIG.year} {AGENCY_CONFIG.brandName}. Built by{' '}
            {AGENCY_CONFIG.founderName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
