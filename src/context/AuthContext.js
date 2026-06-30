/**
 * AuthContext — global authentication state for the entire app.
 *
 * Why a context?
 * - Login, Profile, and navigation all need to know if a user is signed in.
 * - One listener on supabase.auth.onAuthStateChange keeps everything in sync.
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  fetchUserProfile,
  getSavedEmail,
  loadRememberMePreference,
  signInWithEmail,
  signOutUser,
  supabase,
} from '../services/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);

  const loadProfile = useCallback(async (userId) => {
    const { data, error } = await fetchUserProfile(userId);

    if (error) {
      console.warn('[Auth] Could not load profile:', error.message);
      setProfile(null);
      return;
    }

    setProfile(data);
  }, []);

  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      // Must run before getSession so Remember Me picks the correct storage.
      await loadRememberMePreference();

      const { data } = await supabase.auth.getSession();

      if (!mounted) return;

      const currentSession = data.session ?? null;
      setSession(currentSession);

      if (currentSession?.user?.id) {
        await loadProfile(currentSession.user.id);
      }

      setInitializing(false);
    }

    initAuth();

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      setSession(newSession);

      if (newSession?.user?.id) {
        await loadProfile(newSession.user.id);
      } else {
        setProfile(null);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [loadProfile]);

  const signIn = useCallback(async (email, password, rememberMe) => {
    setAuthLoading(true);
    try {
      const { data, error } = await signInWithEmail(email, password, rememberMe);
      return { data, error };
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setAuthLoading(true);
    try {
      const { error } = await signOutUser();
      return { error };
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      initializing,
      authLoading,
      isAuthenticated: Boolean(session),
      signIn,
      signOut,
      refreshProfile: () => {
        if (session?.user?.id) {
          return loadProfile(session.user.id);
        }
        return Promise.resolve();
      },
    }),
    [session, profile, initializing, authLoading, signIn, signOut, loadProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}

/** Helper used by LoginScreen to pre-fill email when Remember Me was enabled. */
export { getSavedEmail };
