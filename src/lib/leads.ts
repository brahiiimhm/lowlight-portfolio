import type { Session } from '@supabase/supabase-js';
import { supabase } from './supabase';

export type LeadStatus = 'new' | 'replied';

export interface LeadInput {
  name: string;
  email: string;
  message: string;
}

export interface Lead extends LeadInput {
  id: string;
  status: LeadStatus;
  created_at: string;
}

const DEMO_KEY = 'lowlight:leads';

export function whatsappUrl(number: string, message: string): string {
  const digits = number.replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Same rules as the CHECK constraints on public.leads. */
export function validateLead(input: LeadInput): { ok: true } | { ok: false; field: keyof LeadInput } {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  if (name.length < 1 || name.length > 120) return { ok: false, field: 'name' };
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, field: 'email' };
  if (message.length < 10 || message.length > 4000) return { ok: false, field: 'message' };
  return { ok: true };
}

function readDemoLeads(): Lead[] {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Lead[]) : [];
  } catch {
    return [];
  }
}

function writeDemoLeads(leads: Lead[]): void {
  try {
    localStorage.setItem(DEMO_KEY, JSON.stringify(leads.slice(0, 50)));
  } catch {
    // Storage can be unavailable (private mode/quota); the form still confirms.
  }
}

export async function saveLead(input: LeadInput): Promise<{ demo: boolean }> {
  const clean: LeadInput = {
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
  };

  if (!supabase) {
    const lead: Lead = {
      ...clean,
      id: crypto.randomUUID(),
      status: 'new',
      created_at: new Date().toISOString(),
    };
    writeDemoLeads([lead, ...readDemoLeads()]);
    return { demo: true };
  }

  const { error } = await supabase.from('leads').insert(clean);
  if (error) throw error;
  return { demo: false };
}

export async function fetchLeads(): Promise<Lead[]> {
  if (!supabase) return readDemoLeads();
  const { data, error } = await supabase
    .from('leads')
    .select('id, name, email, message, status, created_at')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Lead[];
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<void> {
  if (!supabase) {
    writeDemoLeads(readDemoLeads().map((lead) => (lead.id === id ? { ...lead, status } : lead)));
    return;
  }
  const { error } = await supabase.from('leads').update({ status }).eq('id', id);
  if (error) throw error;
}

export async function deleteLead(id: string): Promise<void> {
  if (!supabase) {
    writeDemoLeads(readDemoLeads().filter((lead) => lead.id !== id));
    return;
  }
  const { error } = await supabase.from('leads').delete().eq('id', id);
  if (error) throw error;
}

export async function getAdminSession(): Promise<Session | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getSession();
  if (error) return null;
  return data.session;
}

export function onAdminAuthChange(callback: (session: Session | null) => void): () => void {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((_event, session) => callback(session));
  return () => data.subscription.unsubscribe();
}

export async function signInAdmin(email: string, password: string): Promise<void> {
  if (!supabase) throw new Error('supabase-missing');
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signOutAdmin(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}
