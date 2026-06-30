/**
 * Adaptive auth storage for "Remember Me".
 *
 * When Remember Me is ON  → tokens are saved in AsyncStorage (survives app restart).
 * When Remember Me is OFF → tokens live in memory only (logout on app close).
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

export const REMEMBER_ME_KEY = '@traffic_remember_me';
export const SAVED_EMAIL_KEY = '@traffic_saved_email';

/** In-memory fallback when the user does not want a persistent session. */
const memoryStore = {};

let usePersistentStorage = true;

export const authStorage = {
  getItem: async (key) => {
    if (usePersistentStorage) {
      return AsyncStorage.getItem(key);
    }
    return memoryStore[key] ?? null;
  },
  setItem: async (key, value) => {
    if (usePersistentStorage) {
      return AsyncStorage.setItem(key, value);
    }
    memoryStore[key] = value;
  },
  removeItem: async (key) => {
    if (usePersistentStorage) {
      return AsyncStorage.removeItem(key);
    }
    delete memoryStore[key];
  },
};

/** Load the Remember Me preference before Supabase restores the session. */
export async function loadRememberMePreference() {
  const value = await AsyncStorage.getItem(REMEMBER_ME_KEY);
  // Default to true on first launch so behavior matches Supabase defaults.
  usePersistentStorage = value !== 'false';
  return usePersistentStorage;
}

/** Save Remember Me choice and switch storage mode for future auth tokens. */
export async function setRememberMe(enabled) {
  usePersistentStorage = enabled;
  await AsyncStorage.setItem(REMEMBER_ME_KEY, enabled ? 'true' : 'false');

  if (!enabled) {
    // Clear any tokens that were previously stored on disk.
    const keys = await AsyncStorage.getAllKeys();
    const authKeys = keys.filter((key) => key.startsWith('sb-'));
    if (authKeys.length > 0) {
      await AsyncStorage.multiRemove(authKeys);
    }
  }
}

export async function getSavedEmail() {
  const rememberMe = await AsyncStorage.getItem(REMEMBER_ME_KEY);
  if (rememberMe === 'false') {
    return '';
  }
  return (await AsyncStorage.getItem(SAVED_EMAIL_KEY)) ?? '';
}

export async function saveEmailForRememberMe(email) {
  const rememberMe = await AsyncStorage.getItem(REMEMBER_ME_KEY);
  if (rememberMe === 'false') {
    await AsyncStorage.removeItem(SAVED_EMAIL_KEY);
    return;
  }
  await AsyncStorage.setItem(SAVED_EMAIL_KEY, email.trim());
}

export async function clearSavedEmail() {
  await AsyncStorage.removeItem(SAVED_EMAIL_KEY);
}
