// admin-panel/utils/supabase/server.ts

import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// 🚨 CORRECCIÓN: La función ahora es ASYNC y usa AWAIT en cookies() 🚨
export async function createServerSupabaseClient() {
  const cookieStore = await cookies() as any // Ahora es async/await para mayor estabilidad

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
        // Se omiten set/remove porque este cliente es solo para lectura
      },
    }
  )
}