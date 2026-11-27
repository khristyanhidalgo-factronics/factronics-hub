export const supabaseEnv = {
  url: __SUPABASE_URL__,
  publishableKey: __SUPABASE_PUBLISHABLE_KEY__,
}

/**
 * Solo se considera configurada si hay URL y una publishable key plausible.
 * Nunca se acepta ni se muestra una secret key en el cliente.
 */
export const isSupabaseConfigured =
  /^https:\/\/[a-z0-9]+\.supabase\.co\/?$/i.test(supabaseEnv.url) &&
  supabaseEnv.publishableKey.length > 20 &&
  !supabaseEnv.publishableKey.includes('REEMPLAZAR') &&
  supabaseEnv.publishableKey !== 'tu_publishable_key'
