# Reusable site template prompt

Copy everything below into OpenCode from the template project root. Attach or point it at your filled-in brand sheet.

---

You are updating my portfolio website template to a new brand.

**Inputs**
- Brand sheet: `./brand-intake.md` (if missing, ask me to fill it and stop).
- Optional assets: files already dropped in `public/assets/` and `public/assets/work/`.

**Do this**
1. Read `brand-intake.md` and `src/config/siteConfig.example.ts` (the commented field reference).
2. Rewrite `src/config/siteConfig.ts` so it matches the sheet exactly:
   - Keep the existing `SiteConfig` type from `src/config/types.ts`; do not change component code unless a field is truly missing.
   - Every brand name, tagline, link, metric, service, case study, process step, about paragraph, CTA, footer item, and UI label must come from the sheet. Do not invent claims or metrics.
   - Set `theme.colors` and `theme.fonts` from the sheet's colour and font tables, and set `seo.themeColor` equal to `theme.colors.bg`.
   - Set `whatsapp.number` (digits with country code), `whatsapp.message`, and `whatsapp.ctaLabel` from the sheet. If the sheet leaves the number blank, keep the existing placeholder and flag it in your report.
   - Set the contact form and admin labels from `cta.form.*` and `admin.*` in the sheet; keep their structure and validation messages intact.
   - Set `isPlaceholder: true` on case studies only when the sheet marks them as sample work.
3. Update theme layer to match the new config:
   - In `src/index.css`, replace the default `:root` `--color-*` and `--font-*` values with the new tokens. Keep the semantic variable names unchanged. Keep the `@font-face` blocks aligned with the font files in `public/assets/fonts/`.
   - If the sheet changes font families, update the `@font-face` blocks and `theme.fonts` stacks together. If the font files are missing from `public/assets/fonts/`, keep the fallback stacks and list the missing files for me.
   - `tailwind.config.js` maps Tailwind tokens to CSS variables already; only touch it if the sheet adds a new semantic token.
4. Update asset references in `siteConfig.ts` to the files actually present in `public/assets/`:
   - `hero.image.src`, `about.image.src`, every `caseStudies.items[].image.src`, `seo.ogImage`.
   - If an asset is missing, still point at the intended path and set a clear `fallbackLabel`; the `AssetImage` fallback handles a missing file at runtime.
   - Update `public/assets/favicon.svg` and the favicon/title in `index.html` only if the sheet asks for it.
5. Audit `src/components/` and `src/App.tsx` afterwards: there must be zero hardcoded brand names, copy, links, hex colours, or rgba colours outside `siteConfig.ts` and `src/index.css`.
6. Run `npm run build` and fix every TypeScript or build error before reporting done.
7. Reply with: the new brand name, the colour/font tokens applied, asset files found vs missing, and the build result.

**Constraints**
- Do not add new dependencies.
- Do not change component layout or section order unless the sheet explicitly asks.
- Do not commit or push.
- Leave `src/config/siteConfig.example.ts`, `brand-intake.md`, `TEMPLATE_PROMPT.md`, and the docs untouched unless asked.
