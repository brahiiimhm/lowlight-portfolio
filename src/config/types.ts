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
  };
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
}
