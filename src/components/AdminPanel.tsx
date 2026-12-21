import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import type { SiteConfig } from '../config/types';
import { hasSupabase } from '../lib/supabase';
import {
  deleteLead,
  fetchLeads,
  getAdminSession,
  onAdminAuthChange,
  signInAdmin,
  signOutAdmin,
  updateLeadStatus,
  type Lead,
  type LeadStatus,
} from '../lib/leads';

interface AdminPanelProps {
  config: SiteConfig;
}

export function AdminPanel({ config }: AdminPanelProps) {
  const { admin, brand } = config;
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(hasSupabase);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionError, setActionError] = useState(false);

  useEffect(() => {
    document.title = `${admin.title} — ${brand.name}`;
  }, [admin.title, brand.name]);

  useEffect(() => {
    if (!hasSupabase) return;
    let active = true;
    getAdminSession().then((current) => {
      if (!active) return;
      setSession(current);
      setChecking(false);
    });
    const unsubscribe = onAdminAuthChange((next) => {
      setSession(next);
      setChecking(false);
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setActionError(false);
    try {
      setLeads(await fetchLeads());
    } catch {
      setActionError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (session) void loadLeads();
  }, [session, loadLeads]);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError(false);
    setSigningIn(true);
    try {
      await signInAdmin(email.trim(), password);
      setPassword('');
    } catch {
      setLoginError(true);
    } finally {
      setSigningIn(false);
    }
  }

  async function handleSignOut() {
    await signOutAdmin();
    setLeads([]);
  }

  async function handleStatus(lead: Lead, status: LeadStatus) {
    setActionError(false);
    try {
      await updateLeadStatus(lead.id, status);
      setLeads((current) => current.map((item) => (item.id === lead.id ? { ...item, status } : item)));
    } catch {
      setActionError(true);
    }
  }

  async function handleDelete(lead: Lead) {
    if (!window.confirm(admin.confirmDelete)) return;
    setActionError(false);
    try {
      await deleteLead(lead.id);
      setLeads((current) => current.filter((item) => item.id !== lead.id));
    } catch {
      setActionError(true);
    }
  }

  return (
    <main className="min-h-svh bg-bg text-text">
      <div className="shell py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <header className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted">
                <span aria-hidden="true" className="block size-2.5 rounded-[3px] bg-accent" />
                {brand.name}
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-text sm:text-5xl">
                {admin.title}
              </h1>
              <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
                {admin.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a href="/" className="btn-sm">
                {admin.backToSite}
              </a>
              {session ? (
                <button type="button" onClick={handleSignOut} className="btn-sm">
                  {admin.signOut}
                </button>
              ) : null}
            </div>
          </header>

          {!hasSupabase ? (
            <section className="surface-card mt-8 p-6 sm:p-8">
              <h2 className="font-display text-[1.75rem] font-bold leading-[1] tracking-[-0.035em] text-text">
                {admin.demoTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-pretty text-[0.98rem] leading-relaxed text-muted">{admin.demoBody}</p>
            </section>
          ) : checking ? (
            <p className="mt-10 text-sm text-muted" role="status">
              {admin.loading}
            </p>
          ) : !session ? (
            <section className="surface-card mt-8 max-w-md p-6 sm:p-8">
              <h2 className="font-display text-[1.75rem] font-bold leading-[1] tracking-[-0.035em] text-text">
                {admin.loginTitle}
              </h2>
              <form onSubmit={handleSignIn} className="mt-6">
                <label htmlFor="admin-email" className="field-label">
                  {admin.emailLabel}
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={admin.emailPlaceholder}
                  className="field"
                />

                <label htmlFor="admin-password" className="field-label mt-5">
                  {admin.passwordLabel}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={admin.passwordPlaceholder}
                  className="field"
                />

                {loginError ? (
                  <p role="alert" className="mt-4 text-sm font-medium text-warm">
                    {admin.loginError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={signingIn}
                  className="btn-primary mt-6 w-full disabled:cursor-wait disabled:opacity-70"
                >
                  {signingIn ? admin.signingIn : admin.signIn}
                </button>
              </form>
            </section>
          ) : (
            <section className="mt-10" aria-live="polite">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-[1.9rem] font-bold leading-[1] tracking-[-0.035em] text-text">
                    {admin.inboxTitle}
                  </h2>
                  <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                    {leads.length} {admin.countLabel}
                  </p>
                </div>
                <button type="button" onClick={() => void loadLeads()} disabled={loading} className="btn-sm disabled:cursor-wait disabled:opacity-70">
                  {admin.refresh}
                </button>
              </div>

              {actionError ? (
                <p role="alert" className="mt-4 text-sm font-medium text-warm">
                  {admin.actionError}
                </p>
              ) : null}

              {loading && leads.length === 0 ? (
                <p className="mt-8 text-sm text-muted" role="status">
                  {admin.loading}
                </p>
              ) : leads.length === 0 ? (
                <p className="surface-card mt-6 p-6 text-[0.98rem] leading-relaxed text-muted">{admin.empty}</p>
              ) : (
                <ul className="mt-6 space-y-4">
                  {leads.map((lead) => (
                    <li key={lead.id} className="surface-card p-5 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="break-words font-display text-xl font-bold leading-tight tracking-[-0.025em] text-text">
                            {lead.name}
                          </h3>
                          <a
                            href={`mailto:${lead.email}`}
                            className="mt-1 inline-block break-all font-mono text-[0.72rem] tracking-[0.04em] text-muted underline-offset-4 transition-colors hover:text-accent"
                          >
                            {lead.email}
                          </a>
                        </div>
                        <span
                          className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] ${
                            lead.status === 'new'
                              ? 'border-accent text-accent'
                              : 'border-border text-muted'
                          }`}
                        >
                          {lead.status === 'new' ? admin.statusNew : admin.statusReplied}
                        </span>
                      </div>

                      <p className="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] text-[0.98rem] leading-relaxed text-text">
                        {lead.message}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                        <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted">
                          {admin.dateLabel}: {new Date(lead.created_at).toLocaleString()}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleStatus(lead, lead.status === 'new' ? 'replied' : 'new')}
                            className="btn-sm"
                          >
                            {lead.status === 'new' ? admin.markReplied : admin.reopen}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(lead)}
                            className="btn-sm hover:border-warm hover:text-warm"
                          >
                            {admin.delete}
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
