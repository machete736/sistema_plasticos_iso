'use server'

import { createServerSupabaseClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function actualizarSucursal(id: string, prevState: any, formData: FormData) {
    const nombre = formData.get('nombre') as string
    const direccion = formData.get('direccion') as string
    
    // El checkbox devuelve 'on' si está marcado, null si no.
    // Queremos saber si está ACTIVO.
    const activo = formData.get('activo') === 'on' 
    const es_bodega_central = formData.get('es_bodega_central') === 'on'

    const supabase = await createServerSupabaseClient()

    const { error } = await supabase
        .from('sucursales')
        .update({
            nombre,
            direccion,
            activo, // Aquí es donde "Damos de baja"
            es_bodega_central
        })
        .eq('id', id)

    if (error) {
        return { error: error.message, success: false }
    }

    redirect('/admin/sucursales')
}