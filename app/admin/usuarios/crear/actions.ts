'use server'

import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function crearUsuario(prevState: any, formData: FormData) {
    // 1. Datos del formulario
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const nombre_completo = formData.get('nombre_completo') as string
    const rol = formData.get('rol') as string
    const sucursal_id = formData.get('sucursal_id') as string

    // 2. Crear Cliente con PODERES DE ADMIN (Service Role)
    // ⚠️ ESTO SOLO SE PUEDE HACER EN EL SERVIDOR
    const cookieStore = await cookies()
    
    const supabaseAdmin = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!, // <--- LLAVE MAESTRA
        {
            cookies: {
                get(name: string) { return cookieStore.get(name)?.value },
                set(name: string, value: string, options: any) { },
                remove(name: string, options: any) { },
            },
        }
    )

    // 3. Crear el Usuario en Auth (Authentication)
    const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email: email,
        password: password,
        email_confirm: true // Lo auto-confirmamos para que entre directo
    })

    if (authError) {
        return { error: `Error al crear cuenta: ${authError.message}` }
    }

    if (!authUser.user) {
        return { error: 'No se pudo generar el ID del usuario.' }
    }

    // 4. Crear el Perfil en la base de datos (Tu tabla)
    const { error: profileError } = await supabaseAdmin
        .from('perfiles')
        .insert({
            id: authUser.user.id, // Vinculamos con el ID generado arriba
            nombre_completo,
            rol,
            sucursal_asignada_id: sucursal_id
        })

    if (profileError) {
        // Si falla el perfil, deberíamos borrar el usuario Auth para no dejar basura
        await supabaseAdmin.auth.admin.deleteUser(authUser.user.id)
        return { error: `Error al crear perfil: ${profileError.message}` }
    }

    redirect('/admin/usuarios')
}