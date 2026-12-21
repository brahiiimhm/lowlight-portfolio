import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/** True when both Supabase env vars are present at build time. */
export const hasSupabase = Boolean(url && key);

/** Browser Supabase client (null in demo mode). Only uses the publishable key. */
export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null;
