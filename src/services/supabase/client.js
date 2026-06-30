/**
 * Supabase client singleton.
 *
 * Why a single client?
 * - Avoids creating multiple connections on every screen render.
 * - Keeps auth session state consistent across the app.
 *
 * Environment variables use the EXPO_PUBLIC_ prefix so Expo can expose them
 * to the JavaScript bundle at build time. Never commit your anon key to git.
 */

import { createClient } from '@supabase/supabase-js';
import { authStorage } from './authStorage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[Supabase] Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY. ' +
      'Copy .env.example to .env and add your project credentials.'
  );
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '', {
  auth: {
    // Storage mode switches between AsyncStorage and in-memory based on Remember Me.
    storage: authStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

/** Quick health check — returns true if we can reach Supabase. */
export async function checkSupabaseConnection() {
  if (!supabaseUrl || !supabaseAnonKey) {
    return { ok: false, error: 'Missing Supabase environment variables' };
  }

  try {
    const { error } = await supabase.from('traffic_status').select('id').limit(1);
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true, error: null };
  } catch (err) {
    return { ok: false, error: err.message ?? 'Unknown connection error' };
  }
}
