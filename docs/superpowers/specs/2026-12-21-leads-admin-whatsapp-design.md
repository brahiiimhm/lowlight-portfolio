# Leads, Admin Panel, and WhatsApp — Design

- **Intent:** Let visitors send an inquiry and reach the owner on WhatsApp; let the owner read and manage inquiries at `/admin`.
- **Approach chosen:** Supabase Postgres + Auth (new project), optional at runtime; localStorage demo fallback. Admin inbox only, site copy stays in `siteConfig.ts`. WhatsApp floating button + contact-section action.
- **Data:** `public.leads` (`id`, `name`, `email`, `message`, `status` new/replied, `created_at`). Anonymous insert only. Authenticated admin read/update/delete. Public signups must be disabled in Supabase Auth; the owner creates one admin user.
- **Env:** `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`; publishable key only.
- **WhatsApp:** `wa.me/<number>?text=<encoded message>`; number placeholder `15550100123` marked for replacement.
- **Non-goals:** Content management, email notifications, multi-admin roles, spam captcha.
