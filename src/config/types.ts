export type ThemeColorKey =
  | 'bg'
  | 'surface'
  | 'surfaceRaised'
  | 'accent'
  | 'accentInk'
  | 'text'
  | 'muted'
  | 'border'
  | 'warm'
  | 'warmDeep';

export type FontKey = 'display' | 'body' | 'accent' | 'mono';

export interface LinkItem {
  label: string;
  href: string;
}

export interface ImageSlot {
  src: string;
  alt: string;
  fallbackLabel: string;
}

export interface MetaItem {
  label: string;
  value: string;
}

export interface WhatsAppConfig {
  /** Digits only, with country code. Placeholder until replaced. */
  number: string;
  message: string;
  ctaLabel: string;
  floatingAriaLabel: string;
}

export interface ContactFormConfig {
  title: string;
  intro: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successBody: string;
  successDemoNote: string;
  reset: string;
  errorMessage: string;
  validation: {
    name: string;
    email: string;
    message: string;
  };
}

export interface AdminConfig {
  title: string;
  subtitle: string;
  loginTitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  signIn: string;
  signingIn: string;
  signOut: string;
  refresh: string;
  inboxTitle: string;
  countLabel: string;
  loading: string;
  empty: string;
  demoTitle: string;
  demoBody: string;
  loginError: string;
  actionError: string;
  statusNew: string;
  statusReplied: string;
  markReplied: string;
  reopen: string;
  delete: string;
  confirmDelete: string;
  dateLabel: string;
  backToSite: string;
}

export interface SiteConfig {
  seo: {
    title: string;
    description: string;
    ogImage: string;
    themeColor: string;
  };
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    line: string;
    description: string;
    audience: string;
    toneOfVoice: string[];
    voiceRules: string[];
  };
  theme: {
    colors: Record<ThemeColorKey, string>;
    fonts: Record<FontKey, string>;
  };
  nav: {
    ariaLabel: string;
    links: LinkItem[];
    cta: LinkItem;
    menuLabel: string;
  };
  hero: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    titleTail: string;
    description: string;
    primaryCta: LinkItem;
    secondaryCta: LinkItem;
    image: ImageSlot;
    caption: string;
    frames: MetaItem[];
  };
  proof: {
    label: string;
    note: string;
    items: { value: string; label: string; note: string }[];
  };
  services: {
    heading: string;
    intro: string;
    items: {
      id: string;
      label: string;
      title: string;
      summary: string;
      deliverables: string[];
      outcome: string;
    }[];
  };
  caseStudies: {
    label: string;
    heading: string;
    italicWord: string;
    intro: string;
    items: {
      id: string;
      label: string;
      title: string;
      summary: string;
      tags: string[];
      image: ImageSlot;
      meta: MetaItem[];
      isPlaceholder?: boolean;
    }[];
  };
  process: {
    label: string;
    heading: string;
    italicWord: string;
    intro: string;
    steps: {
      id: string;
      title: string;
      summary: string;
      output: string;
    }[];
  };
  about: {
    label: string;
    titleLead: string;
    titleAccent: string;
    titleTail: string;
    body: string[];
    pullQuote: string;
    image: ImageSlot;
    facts: MetaItem[];
  };
  cta: {
    label: string;
    titleLead: string;
    titleAccent: string;
    titleTail: string;
    body: string;
    primary: LinkItem;
    secondary: LinkItem;
    note: string;
    form: ContactFormConfig;
  };
  whatsapp: WhatsAppConfig;
  footer: {
    tagline: string;
    socialLabel: string;
    socials: { label: string; handle: string; href: string }[];
    email: string;
    location: string;
    legal: string;
    backToTop: string;
  };
  ui: {
    skipToContent: string;
    imageFallbackNote: string;
    sampleLabel: string;
    openingQuote: string;
    closingQuote: string;
  };
  admin: AdminConfig;
}
