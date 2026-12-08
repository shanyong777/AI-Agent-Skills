export type CurrencyCode = 'USD' | 'MYR';

export interface ShowcaseBuild {
  id: string;
  client: string;
  category: string;
  summary: string;
  turnaround: string;
  stack: string;
  image: string;
  imageAlt: string;
  outcome: string;
  deliverables: string[];
  previewHighlights: {
    label: string;
    detail: string;
  }[];
}

export interface ProcessStage {
  title: string;
  duration: string;
  description: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  featured: boolean;
  priceAmount: Record<CurrencyCode, number>;
  turnaround: string;
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const AGENCY_CONFIG = {
  brandName: 'Framehouse',
  founderName: 'Peter Chew',
  email: 'hello@framehouse.studio',
  whatsappNumber: '60123456789',
  whatsappDisplay: '+60 12-345 6789',
  whatsappPrefill:
    'Hi Peter, I visited Framehouse and would like to discuss building a website for my business.',
  responseTime: 'Replies within 4 business hours',
  primaryCtaLabel: 'Start a project',
  secondaryCtaLabel: 'View live builds',
  whatsappCtaLabel: 'Message on WhatsApp',
  year: '2026',
};

export const HERO_CONTENT = {
  eyebrow: 'Web design and deployment studio',
  headline: 'Websites built and launched in five days.',
  subtext:
    'We design, build, and deploy conversion-focused sites for small businesses with domains, hosting, and analytics handled completely.',
  image: '/images/hero-studio.jpg',
  imageAlt: 'Minimalist studio desk with a laptop showing a clean business website layout',
};

export const SHOWCASE_BUILDS: ShowcaseBuild[] = [
  {
    id: 'kopi-crumb',
    client: 'Kopi and Crumb Roasters',
    category: 'Cafe and Bakery Concept',
    summary:
      'Mobile-first digital menu, morning pre-order WhatsApp flow, and Google Maps integration built for busy neighborhood walk-ins.',
    turnaround: '4 days',
    stack: 'Astro, Tailwind CSS, Cloudflare Pages',
    image: '/images/work-roasters.jpg',
    imageAlt: 'Laptop and smartphone on a concrete counter displaying the Kopi and Crumb website',
    outcome: 'Built to convert local map searches into table bookings and takeaway orders.',
    deliverables: [
      'Responsive homepage and interactive daily menu',
      'One-tap WhatsApp pre-order and catering inquiry routing',
      'Google Business Profile and local SEO metadata setup',
      'Custom domain with global Cloudflare edge caching',
    ],
    previewHighlights: [
      {
        label: 'Above-the-fold menu access',
        detail: 'Visitors reach daily espresso and pastry offerings in one tap on mobile.',
      },
      {
        label: 'Instant location handoff',
        detail: 'Opening hours and one-click directions sit directly in the top bar.',
      },
      {
        label: 'Zero monthly builder fees',
        detail: 'Static edge hosting keeps recurring operating overhead near zero.',
      },
    ],
  },
  {
    id: 'linden-dental',
    client: 'Linden Dental Care',
    category: 'Neighborhood Clinic Concept',
    summary:
      'Calm treatment guide, transparent fee tables, and direct WhatsApp appointment scheduling designed for first-time patients.',
    turnaround: '5 days',
    stack: 'Next.js, Tailwind CSS, Vercel',
    image: '/images/work-clinic.jpg',
    imageAlt: 'Tablet on a white stone clinic desk showing the Linden Dental Care booking page',
    outcome: 'Replaces slow PDF price sheets with clear treatment pages and fast booking.',
    deliverables: [
      'Service pages for scaling, implants, and orthodontic care',
      'Patient intake form with instant WhatsApp fallback',
      'Accessible typography and high-contrast mobile layouts',
      'Privacy-friendly traffic tracking via Umami analytics',
    ],
    previewHighlights: [
      {
        label: 'Plain-language treatment cards',
        detail: 'Patients compare procedures and visit durations without clinical jargon.',
      },
      {
        label: 'Direct desk scheduling',
        detail: 'Booking requests land straight in the clinic reception inbox and phone.',
      },
      {
        label: 'Verified search indexing',
        detail: 'Structured schema markup helps local clinic searches surface key services.',
      },
    ],
  },
  {
    id: 'timberline-carpentry',
    client: 'Timberline Carpentry',
    category: 'Interior Renovation Concept',
    summary:
      'High-resolution project gallery and structured quote intake built for custom cabinetry and residential woodwork clients.',
    turnaround: '6 days',
    stack: 'React, Tailwind CSS, Cloudflare Pages',
    image: '/images/work-carpentry.jpg',
    imageAlt: 'Desktop monitor on an architectural workbench showing the Timberline Carpentry portfolio',
    outcome: 'Turns social media followers into qualified renovation inquiries with clear budgets.',
    deliverables: [
      'Filterable kitchen, wardrobe, and commercial project gallery',
      'Guided quote request form capturing room size and timeline',
      'Compressed WebP imagery for instant mobile loading',
      'Automated SSL renewal and Git-based backup repository',
    ],
    previewHighlights: [
      {
        label: 'Visual material showcase',
        detail: 'Full-width project frames let joinery and wood grain stand out cleanly.',
      },
      {
        label: 'Pre-qualified quote form',
        detail: 'Homeowners select project scope before booking a site measurement.',
      },
      {
        label: 'Share-ready social cards',
        detail: 'Custom OpenGraph previews look crisp when pasted into WhatsApp or Instagram.',
      },
    ],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    title: 'Scope',
    duration: 'Day 1',
    description:
      'Share your business offer, photos, and target customers during a short kickoff call or WhatsApp chat.',
  },
  {
    title: 'Prototype',
    duration: 'Days 2-3',
    description:
      'Receive a live staging link within 48 hours to click through on your phone and request direct revisions.',
  },
  {
    title: 'Refine',
    duration: 'Day 4',
    description:
      'Tighten copy, verify mobile layouts, connect WhatsApp buttons, and run speed and accessibility checks.',
  },
  {
    title: 'Launch',
    duration: 'Day 5',
    description:
      'Point your custom domain, activate SSL and Google Search Console, and hand over full repository access.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter-landing',
    name: 'Starter Landing Page',
    tagline: 'Built for solo founders, local shops, and focused ad or social campaigns.',
    featured: false,
    priceAmount: {
      USD: 350,
      MYR: 1290,
    },
    turnaround: 'Delivered in 3-5 days',
    features: [
      'Custom single-page responsive website',
      'Direct WhatsApp and inquiry form integration',
      'Custom domain connection, DNS, and SSL setup',
      'Mobile optimization and Google Search Console indexing',
      'Two rounds of direct design revisions',
      'Full code ownership with zero platform lock-in',
    ],
  },
  {
    id: 'business-site',
    name: 'Full Business Website',
    tagline: 'Complete multi-page presence for clinics, studios, cafes, and service teams.',
    featured: true,
    priceAmount: {
      USD: 750,
      MYR: 2690,
    },
    turnaround: 'Delivered in 5-7 days',
    features: [
      'Up to 5 custom pages (Home, Services, Work, About, Contact)',
      'Optional editable CMS for menus, blogs, or project galleries',
      'Local SEO structure, OpenGraph share cards, and analytics',
      'WhatsApp lead routing plus validated email inquiry form',
      'Cloudflare Pages or Vercel production deployment pipeline',
      'Three rounds of revisions plus 14-day post-launch support',
    ],
  },
];

export const CARE_PLAN = {
  name: 'Optional Hosting and Care Plan',
  summary:
    'Hands-off domain renewal checks, uptime monitoring, monthly content updates, and backups.',
  priceAmount: {
    USD: 29,
    MYR: 99,
  },
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do I own my website and domain after launch?',
    answer:
      'Yes. Your domain stays registered under your own account, and you receive full access to the source code repository and hosting account once the final balance is settled.',
  },
  {
    question: 'What if I do not have professional photos or written copy yet?',
    answer:
      'We help structure and write clear, plain-language website copy based on a 15-minute chat about your business. You can start with clean phone photos or curated editorial visuals and swap in new photography anytime.',
  },
  {
    question: 'Are there monthly platform fees like Wix or Webflow?',
    answer:
      'No. We deploy standard business websites onto modern static edge hosting such as Cloudflare Pages or Vercel, which has a generous free tier for most small-business traffic. You only pay your annual domain renewal unless you add our optional Care Plan.',
  },
  {
    question: 'How do payments work for a new project?',
    answer:
      'Projects start with a 50% kickoff deposit to lock in your build slot, with the remaining 50% due only after you review the live staging link and approve the site for launch.',
  },
  {
    question: 'Can I request text or photo changes after the website is live?',
    answer:
      'Small post-launch tweaks are included during your first 14 days. After that, you can edit pages yourself if we set up a CMS, request one-off updates as needed, or subscribe to the optional monthly Care Plan.',
  },
];
