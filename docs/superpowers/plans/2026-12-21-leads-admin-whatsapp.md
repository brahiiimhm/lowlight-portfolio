# Leads, Admin Panel, and WhatsApp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Supabase-backed lead form, a protected `/admin` lead inbox, and WhatsApp contact actions to the LOWLIGHT portfolio template.

**Architecture:** The public site stays static and config-driven. Supabase is optional at build time: with `VITE_SUPABASE_*` env vars the lead form inserts into `public.leads` and `/admin` authenticates with Supabase Auth; without them the form uses a localStorage demo store and `/admin` shows a setup notice. WhatsApp links are generated from `siteConfig.whatsapp`.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind, `@supabase/supabase-js`.

**Spec:** Approved via conversation; design summary in `docs/superpowers/specs/2026-12-21-leads-admin-whatsapp-design.md`.

## Global Constraints

- No hardcoded brand names, copy, links, metrics, or colours in components; new copy lives in `src/config/siteConfig.ts`.
- Keep existing brand tokens, focus rings, no-wrap buttons, and horizontal overflow guards.
- `VITE_SUPABASE_*` uses only the publishable/anon key; never a service role key.
- Admin reads/updates/deletes are blocked for anonymous users by RLS.
- WhatsApp number is a placeholder until replaced in `siteConfig.ts`.

## Review Focus

- A lead with missing/invalid fields submits: client validation blocks and announces the error.
- Supabase env missing: form succeeds in demo mode and admin explains setup instead of crashing.
- Admin without a session: sees login only, never lead rows.
- Long or special-character lead messages: form/table wrap without sideways scroll.
- `/admin` direct load on a static host: rewrite serves the SPA.

---

### Task 1: Data layer and config

**Files:** Create `.env.example`, `supabase/migrations/20261221000000_create_leads.sql`, `src/lib/supabase.ts`, `src/lib/leads.ts`; modify `src/config/types.ts`, `src/config/siteConfig.ts`, `src/config/siteConfig.example.ts`.

**Interfaces:**
- `whatsappUrl(number: string, message: string): string`
- `saveLead(input: LeadInput): Promise<{ demo: boolean }>`
- `fetchLeads(): Promise<Lead[]>`, `updateLeadStatus(id, status)`, `deleteLead(id)`, `signInAdmin(email, password)`, `signOutAdmin()`, `getAdminSession()`, `onAdminAuthChange(cb)`

- [ ] Add `leads` table with constraints, `INSERT` policy for `anon, authenticated`, and `SELECT/UPDATE/DELETE` policies for `authenticated`.
- [ ] Add `whatsapp`, `cta.form`, and `admin` copy blocks to the `SiteConfig` type, active config, and example config with comments.
- [ ] Implement Supabase client and localStorage demo fallback helpers.
- [ ] `npm run build` passes.

### Task 2: Lead form and WhatsApp UI

**Files:** Create `src/components/ContactForm.tsx`, `src/components/WhatsAppButton.tsx`; modify `src/components/CTA.tsx`, `src/App.tsx`.

- [ ] Render contact form in the CTA section with idle/submitting/success/error states, honeypot, and demo notice.
- [ ] Add WhatsApp primary CTA button and fixed floating WhatsApp button using config link.
- [ ] `npm run build` passes; browser checks: form submit in demo mode, no wrapped buttons, no horizontal overflow at 375px.

### Task 3: Admin panel

**Files:** Create `src/components/AdminPanel.tsx`; modify `src/App.tsx`.

- [ ] Route `/admin` to the admin panel without adding a router.
- [ ] Login form via Supabase Auth; auth listener shows inbox only when session exists.
- [ ] Inbox lists leads newest first with status, mark replied/reopen, delete, refresh, sign out.
- [ ] Demo mode shows setup notice, no fake auth.

### Task 4: Hosting, docs, verification

**Files:** Create `vercel.json`; modify `README.md`, `brand-intake.md`, `TEMPLATE_PROMPT.md`.

- [ ] SPA rewrite for `/admin`.
- [ ] Document Supabase setup, admin user creation, disabling public signups, WhatsApp placeholder.
- [ ] Run swap-config build check, browser smoke test, commit and push.
