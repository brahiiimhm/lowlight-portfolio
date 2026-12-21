# Brand intake sheet

Fill this in, or hand it to an AI with `TEMPLATE_PROMPT.md`. Field order matches `src/config/siteConfig.ts` and `src/config/siteConfig.example.ts`.

## 1. SEO
- **Page title** (`seo.title`):
- **Meta description** (`seo.description`):
- **Social share image** (`seo.ogImage`, e.g. `/assets/og.jpg`):
- **Browser theme colour** (`seo.themeColor`, match `theme.colors.bg`):

## 2. Brand
- **Brand name** (`brand.name`):
- **Short name** (`brand.shortName`):
- **Tagline** (`brand.tagline`):
- **One-line positioning** (`brand.line`):
- **Description** (`brand.description`):
- **Target audience** (`brand.audience`):
- **Tone of voice** (`brand.toneOfVoice`, comma-separated):
- **Voice rules** (`brand.voiceRules`, one per line):

## 3. Theme
### Colours
| Token | Hex / CSS value | Notes |
| --- | --- | --- |
| `theme.colors.bg` | | Page background |
| `theme.colors.surface` | | Cards, alternating bands |
| `theme.colors.surfaceRaised` | | Hover / raised surfaces |
| `theme.colors.accent` | | Primary accent (buttons, pointers) |
| `theme.colors.accentInk` | | Text on accent |
| `theme.colors.text` | | Primary text |
| `theme.colors.muted` | | Secondary labels |
| `theme.colors.border` | | Hairlines (rgba ok) |
| `theme.colors.warm` | | Secondary warm tone for imagery |
| `theme.colors.warmDeep` | | Deep warm tone for gradients |

### Fonts
| Token | CSS font stack | File in `public/assets/fonts/` |
| --- | --- | --- |
| `theme.fonts.display` | | |
| `theme.fonts.body` | | |
| `theme.fonts.accent` (italic serif) | | |
| `theme.fonts.mono` | | |

## 4. Navigation
- **Aria label** (`nav.ariaLabel`):
- **Links** (`nav.links`, `Label -> #anchor` or URL, one per line):
- **Primary CTA** (`nav.cta`, `Label -> #anchor`):
- **Mobile menu label** (`nav.menuLabel`):

## 5. Hero
- **Eyebrow** (`hero.eyebrow`):
- **Title** — lead / italic accent word / tail (`hero.titleLead`, `hero.titleAccent`, `hero.titleTail`):
- **Description** (`hero.description`):
- **Primary CTA** (`hero.primaryCta`, `Label -> href`):
- **Secondary CTA** (`hero.secondaryCta`, `Label -> href`):
- **Image** (`hero.image.src`, `alt`, `fallbackLabel`):
- **Caption** (`hero.caption`):
- **Meta frames** (`hero.frames`, 3 rows of `Label: Value`):

## 6. Proof / metrics strip
- **Label** (`proof.label`):
- **Honesty note** (`proof.note`):
- **Stats** (`proof.items`, 4 rows of `Value | Label | Note`):

## 7. Services
- **Heading** (`services.heading`):
- **Intro** (`services.intro`):
- **Offers** (`services.items`, repeat 3–4 times):
  - id:
  - label:
  - title:
  - summary:
  - deliverables (one per line):
  - outcome:

## 8. Case studies
- **Label** (`caseStudies.label`):
- **Heading** + italic word (`caseStudies.heading`, `caseStudies.italicWord`):
- **Intro** (`caseStudies.intro`):
- **Projects** (`caseStudies.items`, repeat 3 times):
  - id / label / title:
  - summary:
  - tags (comma-separated):
  - image `src` / `alt` / `fallbackLabel`:
  - meta (3 rows of `Label: Value`):
  - real work? (`isPlaceholder: false`) or sample (`true`):

## 9. Process
- **Label** (`process.label`):
- **Heading** + italic word (`process.heading`, `process.italicWord`):
- **Intro** (`process.intro`):
- **Steps** (`process.steps`, 3–4 rows of `id | title | summary | output`):

## 10. About
- **Label** (`about.label`):
- **Heading** — lead / italic accent / tail (`about.titleLead`, `about.titleAccent`, `about.titleTail`):
- **Body paragraphs** (`about.body`, one per line):
- **Pull quote** (`about.pullQuote`, one sentence; quote marks hang outside the text):
- **Image** (`about.image.src`, `alt`, `fallbackLabel`):
- **Facts** (`about.facts`, rows of `Label: Value`):

## 11. Final CTA
- **Label** (`cta.label`):
- **Heading** — lead / italic accent / tail (`cta.titleLead`, `cta.titleAccent`, `cta.titleTail`):
- **Body** (`cta.body`):
- **Primary** (`cta.primary`, `Label -> href`, e.g. `mailto:`):
- **Secondary** (`cta.secondary`, `Label -> href`):
- **Note** (`cta.note`, remove once real contact details are in):

## 12. Footer
- **Tagline** (`footer.tagline`):
- **Social label** (`footer.socialLabel`):
- **Socials** (`footer.socials`, rows of `Label | @handle | URL`):
- **Email** (`footer.email`):
- **Location** (`footer.location`):
- **Legal** (`footer.legal`):
- **Back to top** (`footer.backToTop`):

## 13. UI labels
- `ui.skipToContent`:
- `ui.imageFallbackNote`:
- `ui.sampleLabel`:
- `ui.openingQuote` / `ui.closingQuote`:

## 14. WhatsApp and leads
- **WhatsApp number** (`whatsapp.number`, digits only with country code):
- **Prefilled message** (`whatsapp.message`):
- **Button label** (`whatsapp.ctaLabel`):
- **Floating button aria label** (`whatsapp.floatingAriaLabel`):
- **Contact form copy + validation** (`cta.form.*`): labels, placeholders, submit/submitting, success title/body/demo note, reset, error message, field validation messages.
- **Admin copy** (`admin.*`): title, subtitle, login labels, inbox labels, statuses, actions, demo notice, confirm delete.

Admin auth and database use Supabase (`supabase/migrations/20261221000000_create_leads.sql` + `.env.example`).

## 15. Assets checklist
Drop files into `public/assets/` (or `public/assets/work/`):
- [ ] Hero image / video poster
- [ ] About portrait or studio frame
- [ ] Case study cover 1
- [ ] Case study cover 2
- [ ] Case study cover 3
- [ ] Favicon (`public/assets/favicon.svg`)
- [ ] Font files matching `theme.fonts` + `@font-face` blocks in `src/index.css`
