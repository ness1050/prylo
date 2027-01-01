import { createClient } from '@supabase/supabase-js';
const url = (import.meta.env.VITE_SUPABASE_URL ?? '').trim(), key = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();
// A missing or malformed URL falls back to demo mode instead of crashing.
const valid = /^https?:\/\/[a-z0-9.-]+(:\d+)?\/?$/i.test(url);
if (url && !valid) console.warn('VITE_SUPABASE_URL is not a valid URL. Running in demo mode.');
export const db = valid && key ? createClient(url, key) : null;
