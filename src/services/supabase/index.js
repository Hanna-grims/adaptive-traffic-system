export { supabase, checkSupabaseConnection } from './client';
export {
  signInWithEmail,
  signOutUser,
  sendPasswordResetEmail,
  fetchUserProfile,
} from './authService';
export {
  loadRememberMePreference,
  getSavedEmail,
  setRememberMe,
} from './authStorage';
