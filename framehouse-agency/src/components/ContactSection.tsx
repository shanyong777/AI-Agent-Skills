'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { AGENCY_CONFIG, PRICING_TIERS } from '../data/agency';
import { MagneticButton } from './MagneticButton';
import BorderGlow from './reactbits/BorderGlow';
import SpotlightCard from './reactbits/SpotlightCard';

interface ContactSectionProps {
  isDark: boolean;
  selectedPackage: string;
  prefillNote: string;
}

interface FormState {
  name: string;
  contact: string;
  packageId: string;
  details: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  details?: string;
}

export function ContactSection({
  isDark,
  selectedPackage,
  prefillNote,
}: ContactSectionProps) {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    packageId: selectedPackage || PRICING_TIERS[1].id,
    details: prefillNote || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>(
    'idle'
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (selectedPackage) {
      setForm((prev) => ({ ...prev, packageId: selectedPackage }));
    }
  }, [selectedPackage]);

  useEffect(() => {
    if (prefillNote) {
      setForm((prev) => ({
        ...prev,
        details: prev.details.trim() ? prev.details : prefillNote,
      }));
    }
  }, [prefillNote]);

  const directWhatsappHref = `https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    AGENCY_CONFIG.whatsappPrefill
  )}`;

  const selectedTierName =
    PRICING_TIERS.find((tier) => tier.id === form.packageId)?.name ??
    'Custom Website';

  const submittedWhatsappHref = `https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${AGENCY_CONFIG.founderName}, I am ${form.name} (${form.contact}). Package: ${selectedTierName}. Project details: ${form.details}`
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(AGENCY_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${AGENCY_CONFIG.email}`;
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name or business name.';
    }
    if (form.contact.trim().length < 5) {
      next.contact = 'Enter a valid email address or WhatsApp number.';
    }
    if (form.details.trim().length < 15) {
      next.details =
        'Add at least a short sentence about your business and what you need.';
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('submitted');
    }, 550);
  };

  const resetForm = () => {
    setForm({
      name: '',
      contact: '',
      packageId: PRICING_TIERS[1].id,
      details: '',
    });
    setErrors({});
    setStatus('idle');
  };

  return (
    <section id="contact" className="border-t border-line py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Ready to put your business online?
              </h2>
              <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-ink-muted">
                Send a short note about what you sell. You will get a clear
                timeline, fixed quote, and optional homepage direction.
              </p>

              <div className="mt-8">
                <BorderGlow
                  backgroundColor={isDark ? '#141820' : '#ffffff'}
                  glowColor="217 91 60"
                  colors={['#2563eb', '#38bdf8', '#1d4ed8']}
                  borderRadius={16}
                  glowIntensity={isDark ? 0.85 : 0.55}
                  animated={!reduceMotion}
                >
                  <div className="p-6">
                    <p className="text-sm font-semibold text-ink">
                      Prefer a direct chat?
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {AGENCY_CONFIG.responseTime}. Skip the form and message
                      directly on WhatsApp.
                    </p>

                    <div className="mt-5">
                      <MagneticButton
                        fullWidth={true}
                        href={directWhatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-accent px-5 py-3 text-sm text-white hover:bg-accent-hover"
                      >
                        <WhatsappLogo
                          size={18}
                          weight="fill"
                          aria-hidden="true"
                        />
                        {AGENCY_CONFIG.whatsappCtaLabel}
                      </MagneticButton>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
                      <div className="flex items-center gap-2 text-sm text-ink-muted">
                        <EnvelopeSimple
                          size={17}
                          weight="regular"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs text-ink">
                          {AGENCY_CONFIG.email}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {copiedEmail ? (
                          <>
                            <Check size={14} weight="bold" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy
                              size={14}
                              weight="regular"
                              aria-hidden="true"
                            />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </BorderGlow>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SpotlightCard
              theme={isDark ? 'dark' : 'light'}
              spotlightColor={
                isDark
                  ? 'rgba(59, 130, 246, 0.18)'
                  : 'rgba(29, 78, 216, 0.09)'
              }
              borderGlow={0.75}
              className="!rounded-2xl !p-6 sm:!p-8"
            >
              {status === 'submitting' ? (
                <div
                  aria-busy="true"
                  aria-live="polite"
                  className="space-y-5 py-4"
                >
                  <div className="h-5 w-40 animate-pulse rounded-lg bg-surface-subtle" />
                  <div className="h-11 w-full animate-pulse rounded-xl bg-surface-subtle" />
                  <div className="h-11 w-full animate-pulse rounded-xl bg-surface-subtle" />
                  <div className="h-28 w-full animate-pulse rounded-xl bg-surface-subtle" />
                  <div className="h-11 w-44 animate-pulse rounded-full bg-surface-subtle" />
                </div>
              ) : status === 'submitted' ? (
                <div aria-live="polite" className="py-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <Check size={22} weight="bold" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
                    Brief prepared for {form.name}
                  </h3>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink-muted">
                    Your summary for the {selectedTierName} package is ready.
                    Send it straight to WhatsApp for the fastest reply, or edit
                    your details below.
                  </p>

                  <dl className="mt-6 space-y-2.5 rounded-2xl border border-line bg-surface-subtle p-4 text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-ink-muted">Contact</dt>
                      <dd className="font-medium text-ink">{form.contact}</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-ink-muted">Selected package</dt>
                      <dd className="font-medium text-ink">
                        {selectedTierName}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <MagneticButton
                      href={submittedWhatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-accent px-5 py-3 text-sm text-white hover:bg-accent-hover"
                    >
                      <WhatsappLogo
                        size={18}
                        weight="fill"
                        aria-hidden="true"
                      />
                      {AGENCY_CONFIG.whatsappCtaLabel}
                    </MagneticButton>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-full border border-line px-5 py-3 text-sm font-medium text-ink hover:bg-surface-subtle"
                    >
                      Send another brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="client-name"
                        className="text-sm font-medium text-ink"
                      >
                        Your name
                      </label>
                      <input
                        id="client-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) => {
                          setForm({ ...form, name: event.target.value });
                          if (errors.name)
                            setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Daniel Lim"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'client-name-error' : 'client-name-help'
                        }
                        className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/75 focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent"
                      />
                      {errors.name ? (
                        <p
                          id="client-name-error"
                          role="alert"
                          className="text-xs font-medium text-red-700 dark:text-red-400"
                        >
                          {errors.name}
                        </p>
                      ) : (
                        <p
                          id="client-name-help"
                          className="text-xs text-ink-muted"
                        >
                          Your name or business name.
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="client-contact"
                        className="text-sm font-medium text-ink"
                      >
                        Email or WhatsApp
                      </label>
                      <input
                        id="client-contact"
                        name="contact"
                        type="text"
                        value={form.contact}
                        onChange={(event) => {
                          setForm({ ...form, contact: event.target.value });
                          if (errors.contact)
                            setErrors({ ...errors, contact: undefined });
                        }}
                        placeholder="daniel@localroast.my"
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={
                          errors.contact
                            ? 'client-contact-error'
                            : 'client-contact-help'
                        }
                        className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/75 focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent"
                      />
                      {errors.contact ? (
                        <p
                          id="client-contact-error"
                          role="alert"
                          className="text-xs font-medium text-red-700 dark:text-red-400"
                        >
                          {errors.contact}
                        </p>
                      ) : (
                        <p
                          id="client-contact-help"
                          className="text-xs text-ink-muted"
                        >
                          Where we should send your quote and staging preview.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="client-package"
                      className="text-sm font-medium text-ink"
                    >
                      Package
                    </label>
                    <select
                      id="client-package"
                      name="packageId"
                      value={form.packageId}
                      onChange={(event) =>
                        setForm({ ...form, packageId: event.target.value })
                      }
                      className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent"
                    >
                      {PRICING_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.name}
                        </option>
                      ))}
                      <option value="custom-scope">
                        Custom scope or website redesign
                      </option>
                    </select>
                    <p className="text-xs text-ink-muted">
                      You can switch packages anytime before kickoff.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="client-details"
                      className="text-sm font-medium text-ink"
                    >
                      About your business
                    </label>
                    <textarea
                      id="client-details"
                      name="details"
                      rows={4}
                      value={form.details}
                      onChange={(event) => {
                        setForm({ ...form, details: event.target.value });
                        if (errors.details)
                          setErrors({ ...errors, details: undefined });
                      }}
                      placeholder="What does your business offer, do you have a domain already, and when do you want to launch?"
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={
                        errors.details
                          ? 'client-details-error'
                          : 'client-details-help'
                      }
                      className="w-full resize-y rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/75 focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent"
                    />
                    {errors.details ? (
                      <p
                        id="client-details-error"
                        role="alert"
                        className="text-xs font-medium text-red-700 dark:text-red-400"
                      >
                        {errors.details}
                      </p>
                    ) : (
                      <p
                        id="client-details-help"
                        className="text-xs text-ink-muted"
                      >
                        Share your current website or social link if you have
                        one.
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      className="bg-accent px-6 py-3.5 text-sm text-white hover:bg-accent-hover"
                    >
                      {AGENCY_CONFIG.primaryCtaLabel}
                      <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
