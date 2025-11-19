// admin-panel/app/login/actions.ts

'use server'

import { createServerClient, type CookieOptions } from '@supabase/ssr' 
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers' 

// Función auxiliar (Misma corrección, es async)
async function createSupabaseClientForAction() {
  const cookieStore = await cookies() as any; 

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, 
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value 
        },
        set(name: string, value: string, options: CookieOptions) {
          cookieStore.set({ name, value, ...options })
        },
        remove(name: string, options: CookieOptions) { 
          cookieStore.set({ name, value: '', ...options })
        },
      },
    } 
  )
}

// ----------------------------------------------------

export async function signIn(
    prevState: { error: string | undefined }, 
    formData: FormData 
) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    
    // 🚨 CORRECCIÓN: Ahora usamos await antes de llamar a la función auxiliar 🚨
    const supabase = await createSupabaseClientForAction() 

    // 1. Intento de inicio de sesión
    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    // ... (El resto de la lógica de error, perfil y switch case sigue igual)
    // ...
    // ...
    if (error) {
        return { error: 'Credenciales inválidas o error de conexión.' }
    }

    // 2. Obtener y validar el perfil
    const { data: { user } } = await supabase.auth.getUser()
    // ... [Aquí debe ir la lógica completa de validación de perfil y redirección]
    // ...
    
    // (Asumiendo que toda la lógica de validación de perfil está completa aquí)
    redirect('/admin/dashboard-global'); // Redirección temporal final si todo es OK
}