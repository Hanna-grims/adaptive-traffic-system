/**
 * Authentication helpers — wraps Supabase Auth calls so screens stay simple.
 */

import { supabase } from './client';
import { clearSavedEmail, saveEmailForRememberMe, setRememberMe } from './authStorage';

/**
 * Sign in with email and password.
 * @param {string} email
 * @param {string} password
 * @param {boolean} rememberMe
 */
export async function signInWithEmail(email, password, rememberMe) {
  await setRememberMe(rememberMe);

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });

  if (!error && rememberMe) {
    await saveEmailForRememberMe(email);
  }

  return { data, error };
}

/** Sign out and clear saved email if Remember Me was disabled. */
export async function signOutUser() {
  const { error } = await supabase.auth.signOut();
  await clearSavedEmail();
  return { error };
}

/**
 * Send a password reset email via Supabase Auth.
 * The user completes the reset through the link in their inbox.
 */
export async function sendPasswordResetEmail(email) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(
    email.trim().toLowerCase()
  );
  return { data, error };
}

/** Fetch the user's profile row (name, email, role) from the profiles table. */
export async function fetchUserProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, name, email, role')
    .eq('id', userId)
    .single();

  return { data, error };
}
