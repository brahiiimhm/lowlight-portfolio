import type { SiteConfig } from './types';

/**
 * TEMPLATE EXAMPLE CONFIG
 * -----------------------
 * Copy this file over `siteConfig.ts` to start from neutral placeholders,
 * or follow TEMPLATE_PROMPT.md to regenerate `siteConfig.ts` from a new brand sheet.
 *
 * Every visible word, link, colour, font stack, and image slot lives here.
 * Components render only what this object provides.
 */
export const siteConfig: SiteConfig = {
  seo: {
    title: 'Your Name — Your practice in one line', // Browser tab + default title
    description: 'One-sentence description of who you help and what you deliver.', // Meta description
    ogImage: '/assets/og-preview.jpg', // Social share image slot (1200×630 ideal)
    themeColor: '#000000', // Browser chrome colour; match theme.colors.bg
  },

  brand: {
    name: 'Your Brand', // Full display name
    shortName: 'Brand', // Compact name for tight spaces
    tagline: 'Your brand line in a few short words.', // Promise / positioning line
    line: 'What you do, for whom, in one sentence.', // Short descriptor
    description: 'A short paragraph describing the practice and its offer.', // Longer description
    audience: 'The people you want to work with.', // Target audience
    toneOfVoice: ['Clear', 'Direct', 'Warm'], // Voice qualities
    voiceRules: ['Lead with the point.', 'Never invent a claim.'], // Copywriting rules
  },

  theme: {
    colors: {
      bg: '#000000', // Page background
      surface: '#111111', // Cards and alternating bands
      surfaceRaised: '#1A1A1A', // Hover / raised surfaces
      accent: '#00E0A4', // Primary accent (buttons, pointers, highlights)
      accentInk: '#000000', // Text placed on the accent colour
      text: '#FFFFFF', // Primary text
      muted: '#9A9A9A', // Secondary labels and captions
      border: 'rgba(255, 255, 255, 0.14)', // Hairline borders
      warm: '#D49A6A', // Secondary warm tone for imagery / decorative accents
      warmDeep: '#2A1A12', // Deep warm tone for gradients inside imagery
    },
    fonts: {
      display: "'Your Display Font', 'Arial Black', sans-serif", // Headlines and numerals
      body: "'Your Body Font', Arial, sans-serif", // Paragraphs and UI
      accent: "'Your Italic Serif', Georgia, serif", // One emphasis word per heading
      mono: "'Your Mono Font', Consolas, monospace", // Meta labels and numbers
    },
  },

  nav: {
    ariaLabel: 'Primary navigation', // Accessible name for the nav landmark
    links: [
      { label: 'Work', href: '#work' }, // Anchor or external URL
      { label: 'Services', href: '#services' },
      { label: 'Process', href: '#process' },
      { label: 'About', href: '#about' },
    ],
    cta: { label: 'Start a project', href: '#contact' }, // Header button
    menuLabel: 'Menu', // Mobile menu label
  },

  hero: {
    eyebrow: 'Your practice, in three words', // Small overline
    titleLead: 'Your main promise,', // Headline before the italic word
    titleAccent: 'emphasis', // The single italic emphasis word
    titleTail: '.', // Punctuation or trailing words after the emphasis
    description: 'The value proposition: who it is for, what they get, and why it works.', // Hero paragraph
    primaryCta: { label: 'Book a call', href: '#contact' }, // Main action
    secondaryCta: { label: 'See work', href: '#work' }, // Secondary action
    image: {
      src: '/assets/placeholder-hero.jpg', // Hero visual slot (portrait 4:5 or 9:16 works best)
      alt: 'Describe what the hero image shows.', // Accessible alternative text
      fallbackLabel: 'Hero visual', // Shown if the image is missing
    },
    caption: 'Image caption or frame label.', // Small caption under the visual
    frames: [
      { label: 'Format', value: 'Format detail' }, // Hero meta row 1
      { label: 'Delivery', value: 'Timeline detail' }, // Hero meta row 2
      { label: 'Standard', value: 'Quality signal' }, // Hero meta row 3
    ],
  },

  proof: {
    label: 'The standard', // Small label above the stats strip
    note: 'Say clearly what these numbers are — standards, results, or samples.', // Honesty note
    items: [
      { value: '01', label: 'Metric label', note: 'Short supporting detail' }, // Stat 1
      { value: '02', label: 'Metric label', note: 'Short supporting detail' }, // Stat 2
      { value: '03', label: 'Metric label', note: 'Short supporting detail' }, // Stat 3
      { value: '04', label: 'Metric label', note: 'Short supporting detail' }, // Stat 4
    ],
  },

  services: {
    heading: 'What the offer includes', // Section heading
    intro: 'One sentence framing the services below.', // Section intro
    items: [
      {
        id: 'service-one', // Stable id / anchor
        label: '01', // Step or item number
        title: 'Service name', // Offer title
        summary: 'What this service is and who it helps.', // One-line description
        deliverables: ['Deliverable one', 'Deliverable two', 'Deliverable three'], // Bullet list
        outcome: 'The concrete result the client gets.', // Outcome line
      },
      {
        id: 'service-two',
        label: '02',
        title: 'Service name',
        summary: 'What this service is and who it helps.',
        deliverables: ['Deliverable one', 'Deliverable two', 'Deliverable three'],
        outcome: 'The concrete result the client gets.',
      },
      {
        id: 'service-three',
        label: '03',
        title: 'Service name',
        summary: 'What this service is and who it helps.',
        deliverables: ['Deliverable one', 'Deliverable two', 'Deliverable three'],
        outcome: 'The concrete result the client gets.',
      },
      {
        id: 'service-four',
        label: '04',
        title: 'Service name',
        summary: 'What this service is and who it helps.',
        deliverables: ['Deliverable one', 'Deliverable two', 'Deliverable three'],
        outcome: 'The concrete result the client gets.',
      },
    ],
  },

  caseStudies: {
    label: 'Selected work', // Overline above the work grid
    heading: 'Proof of the', // Heading before the italic
    italicWord: 'work', // Italic emphasis word
    intro: 'One sentence introducing the case studies.', // Section intro
    items: [
      {
        id: 'case-one', // Stable id
        label: 'Sample 01', // Card overline
        title: 'Project title', // Case study title
        summary: 'Two sentences on the brief, what changed, and why it worked.', // Description
        tags: ['Tag one', 'Tag two', 'Tag three'], // Tags shown on the card
        image: {
          src: '/assets/work/placeholder-case-01.svg', // Cover image slot (3:2 or 4:3)
          alt: 'Describe the case study cover image.', // Accessible alt text
          fallbackLabel: 'Case study cover', // Shown if image is missing
        },
        meta: [
          { label: 'Format', value: 'Value' }, // Result metric 1
          { label: 'Timeline', value: 'Value' }, // Result metric 2
          { label: 'Scope', value: 'Value' }, // Result metric 3
        ],
        isPlaceholder: true, // true adds the "sample" badge; set false for real work
      },
      {
        id: 'case-two',
        label: 'Sample 02',
        title: 'Project title',
        summary: 'Two sentences on the brief, what changed, and why it worked.',
        tags: ['Tag one', 'Tag two', 'Tag three'],
        image: {
          src: '/assets/work/placeholder-case-02.svg',
          alt: 'Describe the case study cover image.',
          fallbackLabel: 'Case study cover',
        },
        meta: [
          { label: 'Format', value: 'Value' },
          { label: 'Timeline', value: 'Value' },
          { label: 'Scope', value: 'Value' },
        ],
        isPlaceholder: true,
      },
      {
        id: 'case-three',
        label: 'Sample 03',
        title: 'Project title',
        summary: 'Two sentences on the brief, what changed, and why it worked.',
        tags: ['Tag one', 'Tag two', 'Tag three'],
        image: {
          src: '/assets/work/placeholder-case-03.svg',
          alt: 'Describe the case study cover image.',
          fallbackLabel: 'Case study cover',
        },
        meta: [
          { label: 'Format', value: 'Value' },
          { label: 'Timeline', value: 'Value' },
          { label: 'Scope', value: 'Value' },
        ],
        isPlaceholder: true,
      },
    ],
  },

  process: {
    label: 'How it works', // Overline above the process list
    heading: 'A simple', // Heading before the italic
    italicWord: 'process', // Italic emphasis word
    intro: 'One sentence framing the steps.', // Section intro
    steps: [
      {
        id: '01', // Step number
        title: 'Step name', // Step title
        summary: 'What happens in this step and who does it.', // Step description
        output: 'What the client receives.', // Deliverable at the end of the step
      },
      { id: '02', title: 'Step name', summary: 'What happens in this step and who does it.', output: 'What the client receives.' },
      { id: '03', title: 'Step name', summary: 'What happens in this step and who does it.', output: 'What the client receives.' },
      { id: '04', title: 'Step name', summary: 'What happens in this step and who does it.', output: 'What the client receives.' },
    ],
  },

  about: {
    label: 'About', // Overline for the story block
    titleLead: 'A short', // Heading before the italic
    titleAccent: 'story', // Italic emphasis word
    titleTail: 'about you.', // Heading after the italic
    body: [
      'First paragraph: who you are and how you work.', // Story paragraph 1
      'Second paragraph: what makes your approach different.', // Story paragraph 2
      'Third paragraph: who you do your best work with.', // Story paragraph 3
    ],
    pullQuote: 'One short pull quote that states your point of view.', // Set between heading and story; quote marks hang outside the text
    image: {
      src: '/assets/placeholder-about.jpg', // Portrait or studio image slot
      alt: 'Describe what the portrait shows.', // Accessible alt text
      fallbackLabel: 'Portrait', // Shown if image is missing
    },
    facts: [
      { label: 'Based', value: 'City, country' }, // Fact row 1
      { label: 'Working with', value: 'Ideal client type' }, // Fact row 2
      { label: 'Toolkit', value: 'Tools or methods' }, // Fact row 3
    ],
  },

  cta: {
    label: 'Next step', // Small label above the CTA
    titleLead: 'Let us make', // Heading before the italic
    titleAccent: 'something', // Italic emphasis word
    titleTail: 'clear.', // Heading after the italic
    body: 'One or two sentences telling the visitor exactly what to send and what happens next.', // CTA paragraph
    primary: { label: 'Email you@example.com', href: 'mailto:you@example.com' }, // Primary email action
    secondary: { label: 'Back to work', href: '#work' }, // Secondary action
    note: 'Replace these sample details before launch.', // Small honesty note
    form: {
      title: 'Or leave a brief', // Form heading
      intro: 'One sentence inviting the visitor to send name, email, and project details.', // Form intro
      nameLabel: 'Name', // Field label
      namePlaceholder: 'Your name', // Field placeholder
      emailLabel: 'Email', // Field label
      emailPlaceholder: 'you@example.com', // Field placeholder
      messageLabel: 'The brief', // Field label
      messagePlaceholder: 'What do you need, and by when?', // Field placeholder
      submit: 'Send inquiry', // Submit button
      submitting: 'Sending…', // Submit button while in flight
      successTitle: 'Brief received.', // Success heading
      successBody: 'What happens next.', // Success body
      successDemoNote: 'Demo mode: saved in this browser only. Add Supabase keys to store it for real.', // Shown when Supabase env is missing
      reset: 'Send another', // Reset button on success
      errorMessage: 'Could not send the brief. Check the fields and try again.', // Generic failure message
      validation: {
        name: 'Add your name.', // Inline validation
        email: 'Add a valid email address.', // Inline validation
        message: 'Tell me a little more — at least 10 characters.', // Inline validation (matches SQL CHECK)
      },
    },
  },

  whatsapp: {
    number: '15550100123', // Digits only with country code; placeholder — replace with the real number
    message: 'Hi — I have a project to discuss.', // Prefilled WhatsApp message
    ctaLabel: 'WhatsApp me', // Contact-section button label
    floatingAriaLabel: 'Chat on WhatsApp', // Accessible name for the floating button
  },

  footer: {
    tagline: 'Your brand line, repeated once for memory.', // Footer sign-off
    socialLabel: 'Follow', // Label above social links
    socials: [
      { label: 'Instagram', handle: '@yourhandle', href: 'https://instagram.com/' }, // Social link
      { label: 'LinkedIn', handle: 'Your Name', href: 'https://linkedin.com/' },
    ],
    email: 'you@example.com', // Contact email
    location: 'City · Timezone', // Location / availability
    legal: '© 2026 Your Brand. All rights reserved.', // Copyright line
    backToTop: 'Back to top', // Back-to-top link
  },

  ui: {
    skipToContent: 'Skip to content', // Accessibility skip link
    imageFallbackNote: 'Image slot — add asset at', // Prefix shown in missing-image fallbacks
    sampleLabel: 'Sample brief', // Badge shown when a case study sets isPlaceholder
    openingQuote: '“', // Opening quotation mark used around pull quotes
    closingQuote: '”', // Closing quotation mark
  },

  admin: {
    title: 'Admin', // Browser title + header brand line
    subtitle: 'Private lead inbox. Only signed-in admin accounts can read inquiries.', // Header subtitle
    loginTitle: 'Sign in', // Login card heading
    emailLabel: 'Email', // Login field label
    emailPlaceholder: 'admin@example.com', // Login placeholder
    passwordLabel: 'Password', // Login field label
    passwordPlaceholder: 'Your password', // Login placeholder
    signIn: 'Sign in', // Login button
    signingIn: 'Signing in…', // Login button while in flight
    signOut: 'Sign out', // Header button
    refresh: 'Refresh', // Inbox button
    inboxTitle: 'Inquiries', // Inbox heading
    countLabel: 'inquiries', // Count unit next to inbox heading
    loading: 'Loading inbox…', // Loading state
    empty: 'No inquiries yet.', // Empty state
    demoTitle: 'Connect Supabase to open the inbox', // Shown when Supabase env vars are missing
    demoBody: 'Setup note pointing to README.md.', // Demo-mode body
    loginError: 'Sign-in failed. Check the email and password, then try again.', // Login failure
    actionError: 'That action failed. Refresh and try again.', // Update/delete failure
    statusNew: 'New', // Status badge
    statusReplied: 'Replied', // Status badge
    markReplied: 'Mark replied', // Row action
    reopen: 'Reopen', // Row action
    delete: 'Delete', // Row action
    confirmDelete: 'Delete this lead permanently?', // Native confirm prompt
    dateLabel: 'Received', // Lead date label
    backToSite: 'Back to site', // Link from admin to home
  },
};

export default siteConfig;
