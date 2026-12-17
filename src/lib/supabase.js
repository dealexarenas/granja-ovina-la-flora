import { createClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '')
  .trim()
  .replace(/\/rest\/v1\/?$/i, '')
  .replace(/\/+$/, '');
const rawAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const isPlaceholderUrl =
  !rawUrl ||
  !/^https?:\/\//i.test(rawUrl) ||
  rawUrl.includes('tu-proyecto');

const isPlaceholderKey =
  !rawAnonKey ||
  rawAnonKey.includes('tu-supabase-anon') ||
  rawAnonKey === 'tu-anon-key';

export const isSupabaseConfigured = !isPlaceholderUrl && !isPlaceholderKey;

export const supabase = isSupabaseConfigured
  ? createClient(rawUrl, rawAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

export const MEDIA_BUCKET = 'granja-media';
