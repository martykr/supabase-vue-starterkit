import { computed, ref } from 'vue'
import { supabase } from '@/lib/supabase'

// Single shared session ref — set once at startup, kept in sync via onAuthStateChange
export const session = ref(null)
export const isAuthenticated = computed(() => !!session.value)

/**
 * Called once in main.js before mounting the app.
 * Hydrates session and subscribes to auth state changes.
 */
export async function initAuth() {
  const { data } = await supabase.auth.getSession()
  session.value = data.session

  supabase.auth.onAuthStateChange((_event, newSession) => {
    session.value = newSession
  })
}

export async function signUp({ email, password, username }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username },
    },
  })
  if (error) throw error
  return data
}

export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function sendPasswordResetEmail(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })
  if (error) throw error
}

export async function updatePassword(newPassword) {
  const { data, error } = await supabase.auth.updateUser({ password: newPassword })
  if (error) throw error
  return data
}

export async function updateEmail(newEmail) {
  const { data, error } = await supabase.auth.updateUser({ email: newEmail })
  if (error) throw error
  return data
}

export async function updateUsername(username) {
  const { data, error } = await supabase.auth.updateUser({
    data: { username },
  })
  if (error) throw error
  // Keep local session in sync
  session.value = data.session ?? session.value
  return data
}
