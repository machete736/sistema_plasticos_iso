'use server'

import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

// 1. Helper para crear el cliente con permisos de escritura (Cookies)
async function createSupabaseClientForAction() {
  const cookieStore = await cookies() as any; // Fix para Next.js 15+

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

// ------------------------------------------------------------------

// 2. Acción de Iniciar Sesión (Login)
export async function signIn(
  prevState: { error: string | undefined },
  formData: FormData
) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  // Usamos nuestro helper local que permite escribir cookies
  const supabase = await createSupabaseClientForAction()

  // Intentar loguearse
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: 'Credenciales inválidas o error de conexión.' }
  }

  // Verificar Rol y Perfil (Seguridad ISO)
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    const { data: perfil } = await supabase
      .from('perfiles')
      .select('rol')
      .eq('id', user.id)
      .single()

    switch (perfil?.rol) {
      case 'SUPER_ADMIN':
        redirect('/admin/dashboard-global')
      case 'GERENTE_TIENDA':
        redirect('/admin/inventario')
      case 'VENDEDOR':
        redirect('/admin/punto-venta')
      default:
        redirect('/admin/unauthorized')
    }
  }

  redirect('/admin/dashboard-global')
}

// ------------------------------------------------------------------

// 3. Acción de Cerrar Sesión (Logout)
export async function signOut() {
  const supabase = await createSupabaseClientForAction()
  await supabase.auth.signOut()
  redirect('/login')
}