import type { SiteConfig } from './types';

/**
 * Single source of truth for every brand, copy, link, colour, and asset slot.
 * Components must read from this object and CSS custom properties only.
 */
export const siteConfig: SiteConfig = {
  seo: {
    title: 'LOWLIGHT — Short-form video edits',
    description:
      'Editorial short-form video edits: warm frame, cold type, one idea per beat. Talking-head cutdowns, hero stacks, captions, grade, and mix.',
    ogImage: '/assets/og-preview.jpg',
    themeColor: '#09090B',
  },

  brand: {
    name: 'LOWLIGHT',
    shortName: 'LOWLIGHT',
    tagline: 'Warm frame. Cold type. One idea per beat.',
    line: 'Editorial video edits for people with something to say.',
    description:
      'LOWLIGHT is a short-form video editing practice. We cut talking-head footage into clear, warm, typographic edits built around one idea per beat.',
    audience:
      'Founders, editors, coaches, and creators who sell with their voice and want edits that respect the argument.',
    toneOfVoice: ['Direct', 'Warm', 'Editorial', 'Unhurried', 'Specific'],
    voiceRules: [
      'Lead with the point.',
      'No greetings, intros, or filler.',
      'One idea per beat.',
      'Never invent a claim.',
    ],
  },

  theme: {
    colors: {
      bg: '#09090B',
      surface: '#14100E',
      surfaceRaised: '#1E1713',
      accent: '#A8F0D0',
      accentInk: '#09090B',
      text: '#F3EFE6',
      muted: '#958F86',
      border: 'rgba(243, 239, 230, 0.14)',
      warm: '#C58C68',
      warmDeep: '#2A1A12',
    },
    fonts: {
      display: "'Bricolage Grotesque', 'Arial Black', sans-serif",
      body: "'Instrument Sans', Arial, sans-serif",
      accent: "'Fraunces', Georgia, serif",
      mono: "'DM Mono', Consolas, monospace",
    },
  },

  nav: {
    ariaLabel: 'Primary navigation',
    links: [
      { label: 'Work', href: '#work' },
      { label: 'Services', href: '#services' },
      { label: 'Process', href: '#process' },
      { label: 'About', href: '#about' },
    ],
    cta: { label: 'Start a project', href: '#contact' },
    menuLabel: 'Menu',
  },

  hero: {
    eyebrow: 'Short-form editing practice',
    titleLead: 'Make the take',
    titleAccent: 'land',
    titleTail: '.',
    description:
      'Editorial short-form edits that turn raw talking-head footage into clear, warm videos. Warm grade, cold type, sentence-case captions, one idea per beat. No filler, no noise, no outro.',
    primaryCta: { label: 'Send a raw take', href: '#contact' },
    secondaryCta: { label: 'See selected work', href: '#work' },
    image: {
      src: '/assets/hero-portrait.jpg',
      alt: 'Warm-graded portrait frame from a talking-head edit',
      fallbackLabel: 'Hero reel frame',
    },
    caption: 'Frame study · sales call breakdown · 9:16',
    frames: [
      { label: 'Format', value: '9:16 · 30 fps' },
      { label: 'Runtime', value: '30–40s' },
      { label: 'Mix', value: '−14 LUFS' },
    ],
  },

  proof: {
    label: 'The edit standard',
    note: 'Built into every LOWLIGHT cut — not a client claim.',
    items: [
      { value: '30–40s', label: 'Target runtime', note: '18–45s allowed range' },
      { value: '9:16', label: 'Delivery format', note: '1080×1920 · 30 fps' },
      { value: '−14', label: 'Voice-led mix', note: 'LUFS integrated · true peak ≤ −1 dBTP' },
      { value: '1', label: 'Idea per beat', note: '3–5 numbered beats, then stop' },
    ],
  },

  services: {
    heading: 'What a LOWLIGHT edit covers',
    intro: 'One editing practice, four passes. Each pass has a job; nothing is added for decoration.',
    items: [
      {
        id: 'talking-head',
        label: '01',
        title: 'Talking-head edits',
        summary:
          'Retakes cut down, breaths removed, and pacing rebuilt around the argument — not around the edit.',
        deliverables: [
          'Retake and filler cutdown',
          'Cold open and hook pass',
          'Hard-cut structure with 3–5 beats',
        ],
        outcome: 'A clear, watchable take that reaches the point before the viewer leaves.',
      },
      {
        id: 'hooks',
        label: '02',
        title: 'Hooks & hero stacks',
        summary:
          'Words land on speech. One italic word carries the emphasis; the rest of the lockup stays quiet.',
        deliverables: [
          'Hook written before the timeline',
          'Bricolage + Fraunces hero lockups',
          'Word-by-word reveal on the spoken beat',
        ],
        outcome: 'The first three seconds earn the next ten.',
      },
      {
        id: 'captions',
        label: '03',
        title: 'Captions & rhythm',
        summary:
          'Sentence-case captions at 58% height, held for the phrase and cut hard at the end.',
        deliverables: [
          '1–3 word caption phrases in Bone',
          'Index cards with one Signal pointer',
          'Hard cuts, slow push-ins, zero bounce',
        ],
        outcome: 'Every line reads at a glance, even on mute.',
      },
      {
        id: 'finish',
        label: '04',
        title: 'Grade, sound & delivery',
        summary:
          'Warm footage, cold graphics. A voice-led mix with one low bed and three sounds, no more.',
        deliverables: [
          'Warm umber grade inside the footage',
          'Voice at −14 LUFS with a ducked bed',
          'H.264 1080×1920 master, captions burned in',
        ],
        outcome: 'A finished master that feels considered on every frame.',
      },
    ],
  },

  caseStudies: {
    label: 'Selected work',
    heading: 'One idea per',
    italicWord: 'beat',
    intro:
      'Three sample briefs that show the format: hook, numbered beat, proof, then stop. Swap these for real client work before launch.',
    items: [
      {
        id: 'signal-breakdown',
        label: 'Sample 01',
        title: 'Sales call breakdown',
        summary:
          'A 29-second talking-head edit from one raw take. Retakes removed, four numbered beats, a hero stack hook, and a hard cut to Blackout on the last line.',
        tags: ['Talking head', 'Hero stack', '4 beats'],
        image: {
          src: '/assets/work/case-01.svg',
          alt: 'Editorial cover with the word waffling set in italic serif',
          fallbackLabel: 'Case study cover',
        },
        meta: [
          { label: 'Format', value: '9:16' },
          { label: 'Runtime', value: '29s' },
          { label: 'Beats', value: '4' },
        ],
        isPlaceholder: true,
      },
      {
        id: 'phone-meetings',
        label: 'Sample 02',
        title: 'No phone meetings',
        summary:
          'An index-card-led edit that frames one rule as a numbered takeaway, then lets the speaker prove it in under five seconds.',
        tags: ['Index cards', 'Proof beat', 'Captions'],
        image: {
          src: '/assets/work/case-02.svg',
          alt: 'Bone-coloured index card with a giant numeral two',
          fallbackLabel: 'Case study cover',
        },
        meta: [
          { label: 'Format', value: '9:16' },
          { label: 'Card hold', value: '1.2s' },
          { label: 'Signal', value: '1 pointer' },
        ],
        isPlaceholder: true,
      },
      {
        id: 'camera-lighting',
        label: 'Sample 03',
        title: 'Camera and lighting',
        summary:
          'A calmer, warmer edit for a practical setup tip. Two shots, one list, and a final line that lands without an outro card.',
        tags: ['Talking head', 'Warm grade', 'No CTA'],
        image: {
          src: '/assets/work/case-03.svg',
          alt: 'Blackout index card with a Signal-green numeral four',
          fallbackLabel: 'Case study cover',
        },
        meta: [
          { label: 'Format', value: '9:16' },
          { label: 'Shots', value: '2' },
          { label: 'Outro', value: 'None' },
        ],
        isPlaceholder: true,
      },
    ],
  },

  process: {
    label: 'How it works',
    heading: 'From raw take to',
    italicWord: 'master',
    intro: 'Four passes, one clear handoff at each. You always know what is being decided and why.',
    steps: [
      {
        id: '01',
        title: 'Brief & cutdown',
        summary:
          'Send the raw take and the one idea it needs to land. Retakes, breaths, and false starts get cut first.',
        output: 'Tightened transcript + cut plan',
      },
      {
        id: '02',
        title: 'Hook & structure',
        summary:
          'Write the hook before the timeline. Number the beats, place the turns, and decide where cards interrupt.',
        output: 'Timeline + hero stack script',
      },
      {
        id: '03',
        title: 'Type, captions & rhythm',
        summary:
          'Captions at 58% height, index cards on Blackout, Signal used once per card, hard cuts throughout.',
        output: 'Picture lock',
      },
      {
        id: '04',
        title: 'Grade, mix & master',
        summary:
          'Warm the footage, keep the graphics strict, set the voice at −14 LUFS, and deliver the vertical master.',
        output: '1080×1920 H.264 + AAC master',
      },
    ],
  },

  about: {
    label: 'About LOWLIGHT',
    titleLead: 'Warm frame.',
    titleAccent: 'Cold',
    titleTail: 'type.',
    body: [
      'LOWLIGHT is a short-form editing practice built on a simple split: the footage carries the warmth, the graphics stay strict.',
      'That means a warm umber grade and natural skin tones in the frame — and only Blackout, Bone, Signal, and Smoke on the graphic layer. No gradient type. No second accent. No decorative noise.',
      'The work is for founders, editors, coaches, and creators who sell with their voice and want an edit that respects the argument. One idea per video. Three to five beats. End on the point.',
    ],
    pullQuote:
      'The footage carries the warmth. The graphics stay strict.',
    image: {
      src: '/assets/about-frame.jpg',
      alt: 'Warm-graded frame of a speaker mid-sentence at a desk mic',
      fallbackLabel: 'Studio frame',
    },
    facts: [
      { label: 'Line', value: 'Warm frame. Cold type. One idea per beat.' },
      { label: 'System', value: 'Blackout · Bone · Signal · Smoke' },
      {
        label: 'Type',
        value: 'Bricolage Grotesque · Instrument Sans · Fraunces Italic · DM Mono',
      },
      { label: 'Base', value: 'Remote — working worldwide' },
    ],
  },

  cta: {
    label: 'Start a project',
    titleLead: 'Send the',
    titleAccent: 'raw',
    titleTail: 'take.',
    body:
      "Tell me the one idea it needs to land, drop a link to the footage, and I'll reply with a cut plan and a first-slot date. Two edit slots open each week — the next one closes Friday.",
    primary: { label: 'Email hello@lowlight.studio', href: 'mailto:hello@lowlight.studio' },
    secondary: { label: 'Back to selected work', href: '#work' },
    note: 'Sample contact details — replace them in src/config/siteConfig.ts.',
    form: {
      title: 'Or leave a brief',
      intro: 'Name, email, and the one idea the edit needs to land. Replies go out with the next slot.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'The brief',
      messagePlaceholder: 'What are we cutting, and what should it make people do?',
      submit: 'Send inquiry',
      submitting: 'Sending…',
      successTitle: 'Brief received.',
      successBody: "It is in the inbox. I'll reply with a cut plan and the next open slot.",
      successDemoNote: 'Demo mode: saved in this browser only. Add Supabase keys to store it for real.',
      reset: 'Send another',
      errorMessage: 'Could not send the brief. Check the fields and try again.',
      validation: {
        name: 'Add your name.',
        email: 'Add a valid email address.',
        message: 'Tell me a little more — at least 10 characters.',
      },
    },
  },

  // Placeholder number: replace with your WhatsApp number in international format (digits only).
  whatsapp: {
    number: '15550100123',
    message: 'Hi LOWLIGHT — I have a raw take I want edited.',
    ctaLabel: 'WhatsApp me',
    floatingAriaLabel: 'Chat with LOWLIGHT on WhatsApp',
  },

  footer: {
    tagline: 'Warm frame. Cold type. One idea per beat.',
    socialLabel: 'Follow',
    socials: [
      { label: 'Instagram', handle: '@lowlight.edits', href: 'https://instagram.com/' },
      { label: 'YouTube', handle: '@lowlight.edits', href: 'https://youtube.com/' },
      { label: 'TikTok', handle: '@lowlight.edits', href: 'https://tiktok.com/' },
    ],
    email: 'hello@lowlight.studio',
    location: 'Remote · Worldwide',
    legal: '© 2026 LOWLIGHT. Sample portfolio content.',
    backToTop: 'Back to top',
  },

  ui: {
    skipToContent: 'Skip to content',
    imageFallbackNote: 'Image slot — add asset at',
    sampleLabel: 'Sample brief',
    openingQuote: '“',
    closingQuote: '”',
  },

  admin: {
    title: 'LOWLIGHT admin',
    subtitle: 'Private lead inbox. Only signed-in admin accounts can read inquiries.',
    loginTitle: 'Sign in',
    emailLabel: 'Email',
    emailPlaceholder: 'admin@example.com',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Your password',
    signIn: 'Sign in',
    signingIn: 'Signing in…',
    signOut: 'Sign out',
    refresh: 'Refresh',
    inboxTitle: 'Inquiries',
    countLabel: 'inquiries',
    loading: 'Loading inbox…',
    empty: 'No inquiries yet. New briefs from the contact form land here.',
    demoTitle: 'Connect Supabase to open the inbox',
    demoBody:
      'Admin login needs VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local, plus the leads migration applied to your new Supabase project. See README.md for the setup steps. The contact form still works in demo mode and saves briefs in this browser.',
    loginError: 'Sign-in failed. Check the email and password, then try again.',
    actionError: 'That action failed. Refresh and try again.',
    statusNew: 'New',
    statusReplied: 'Replied',
    markReplied: 'Mark replied',
    reopen: 'Reopen',
    delete: 'Delete',
    confirmDelete: 'Delete this lead permanently?',
    dateLabel: 'Received',
    backToSite: 'Back to site',
  },
};

export default siteConfig;
