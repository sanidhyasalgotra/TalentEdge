import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY

export const configured = Boolean(url && anon)
// Placeholder values keep the app renderable (showing a setup notice) when env is missing.
const supabaseUrl = url || 'http://localhost'
// Keep Supabase's default key so existing sessions remain readable.
const storageKey = `sb-${new URL(supabaseUrl).hostname.split('.')[0]}-auth-token`

function authStorage() {
  try {
    const storage = window.localStorage
    const probe = `${storageKey}-probe`
    storage.setItem(probe, '')
    storage.removeItem(probe)
    return storage
  } catch {
    const entries = new Map()
    return {
      getItem: (key) => entries.get(key) ?? null,
      setItem: (key, value) => entries.set(key, value),
      removeItem: (key) => entries.delete(key),
    }
  }
}

const storage = authStorage()
export const supabase = createClient(supabaseUrl, anon || 'missing', { auth: { storageKey, storage } })

export async function signOutSession() {
  try {
    const { error } = await supabase.auth.signOut({ scope: 'global' })
    if (!error) return true
  } catch {
    // A rejected revocation request must also fall back to local cleanup.
  }

  storage.removeItem(storageKey)
  // With no stored access token, the SDK skips revocation and emits SIGNED_OUT.
  const { error } = await supabase.auth.signOut({ scope: 'local' })
  if (error) throw error
  return false
}
