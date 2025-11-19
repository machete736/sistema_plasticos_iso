'use server'

import { createServerSupabaseClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function crearSucursal(prevState: any, formData: FormData) {
    const nombre = formData.get('nombre') as string
    const direccion = formData.get('direccion') as string
    // Los checkbox en HTML mandan "on" si están marcados, o null si no.
    const es_bodega_central = formData.get('es_bodega_central') === 'on'

    const supabase = await createServerSupabaseClient()

    const { error } = await supabase
        .from('sucursales')
        .insert({
            nombre,
            direccion,
            es_bodega_central,
            activo: true
        })

    if (error) {
        return { error: error.message }
    }

    redirect('/admin/sucursales')
}