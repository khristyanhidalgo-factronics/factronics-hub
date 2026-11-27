export const supabaseEnv = {
  url: __SUPABASE_URL__,
  publishableKey: __SUPABASE_PUBLISHABLE_KEY__,
}

export const isSupabaseConfigured =
  /^https:\/\/[a-z0-9]+\.supabase\.co\/?$/i.test(supabaseEnv.url) &&
  supabaseEnv.publishableKey.length > 20 &&
  !supabaseEnv.publishableKey.includes('REEMPLAZAR') &&
  supabaseEnv.publishableKey !== 'tu_publishable_key'
