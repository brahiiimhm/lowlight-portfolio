# LOWLIGHT portfolio template

Single-page Vite + React + TypeScript + Tailwind portfolio, driven entirely by one config object. Every word, colour, font stack, link, metric, and image slot lives in `src/config/siteConfig.ts`; theme values flow into CSS custom properties via `src/theme.ts` and `src/index.css`.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck + production build
npm run preview  # preview dist/
```

## Reuse in 3 steps

1. **Duplicate this folder** (`portfolio/`) to a new name and `npm install`.
2. **Drop in a new brand sheet and assets**:
   - Fill in `brand-intake.md` (or paste your own brand doc).
   - Put images in `public/assets/` and `public/assets/work/`, fonts in `public/assets/fonts/`.
3. **Paste `TEMPLATE_PROMPT.md` into OpenCode** from the new project root. It rewrites `src/config/siteConfig.ts`, syncs `:root` tokens in `src/index.css` and asset references, audits components for hardcoded values, and runs `npm run build`.

## Leads, admin panel, and WhatsApp

- **WhatsApp:** `siteConfig.whatsapp.number` is a placeholder (`15550100123`). Replace it with your number (digits only, country code) and edit the prefilled `message`. It drives the floating button and the contact-section CTA.
- **Contact form:** saves to Supabase table `public.leads`. Without env keys it saves to localStorage as a demo and the success message says so.
- **Admin panel:** `http://localhost:5173/admin` (or `/admin` on your host, handled by `vercel.json`). Requires Supabase Auth sign-in.

### Supabase setup (new project)

1. Create a project at supabase.com.
2. SQL Editor → New query → run `supabase/migrations/20261221000000_create_leads.sql`.
3. Authentication → Providers → Email: turn **off** "Allow new users to sign up". Then Authentication → Users → Add user: create your admin email + password.
4. Copy `.env.example` to `.env.local` and fill `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (publishable/anon key only).
5. Rebuild/restart the dev server.

RLS allows anonymous visitors to insert leads only; read/update/delete require an authenticated account. Never use a service role key in a `VITE_*` variable.

## File map

| Path | Role |
| --- | --- |
| `src/config/siteConfig.ts` | Active brand config (single source of truth) |
| `src/config/siteConfig.example.ts` | Commented placeholder config for any new brand |
| `src/config/types.ts` | Strict `SiteConfig` type |
| `src/theme.ts` | Pushes config colours, fonts, SEO meta into the document |
| `src/index.css` | `@font-face`, default CSS variables, reusable classes, scroll reveal |
| `src/components/` | `Header`, `Hero`, `ProofStrip`, `Services`, `CaseStudies`, `Process`, `About`, `CTA`, `Footer`, `AssetImage`, `ContactForm`, `WhatsAppButton`, `AdminPanel` |
| `src/lib/supabase.ts`, `src/lib/leads.ts` | Optional Supabase client, lead helpers, auth helpers, WhatsApp URL builder, localStorage demo fallback |
| `supabase/migrations/` | `leads` table, RLS policies, grants |
| `.env.example` | Supabase env template (no secrets) |
| `vercel.json` | SPA rewrite so `/admin` loads on static hosting |
| `docs/superpowers/` | Design + implementation plan for the leads feature |
| `tailwind.config.js` | Maps Tailwind colour/font tokens to CSS variables |
| `public/assets/` | Images, fonts, case covers, favicon, `og-preview.jpg` (1200×630 share image) |
| `brand-intake.md` | Blank fill-in brand sheet matching `siteConfig.ts` |
| `TEMPLATE_PROMPT.md` | Copy-paste prompt to rebrand the template from a sheet |
| `index.html` | Shell only; title/meta are set at runtime from config, plus a `#000` first-paint fallback |

## How theming works

1. `siteConfig.ts` holds raw token values (`theme.colors`, `theme.fonts`).
2. `applySiteTheme(siteConfig)` in `src/theme.ts` runs before render and writes them to `:root` as `--color-*` and `--font-*`.
3. Tailwind classes use semantic names (`bg-bg`, `text-text`, `text-accent`, `border-border`, `font-display`) mapped to those variables, so changing the config re-skins the whole site without component edits.
4. `src/index.css` also carries default `:root` values matching the LOWLIGHT config, so a clone with a swapped `siteConfig.ts` still shows the new palette on first paint after `applySiteTheme` runs.

## Image fallbacks

`AssetImage` renders an `<img>` and, if the file is missing or fails to load, swaps to a token-styled placeholder showing the slot path (`ui.imageFallbackNote` + `image.src`). No layout shift; drop a file at that path and it appears.

## Sample content notice

The shipped LOWLIGHT content is sample portfolio copy (services, metrics, case studies, social links, email) built from the local LOWLIGHT brand sheet. Replace contact/social details in `siteConfig.ts` before launch.
