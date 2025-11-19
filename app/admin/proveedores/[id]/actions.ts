'use server'

import { createServerSupabaseClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function actualizarProveedor(id: string, prevState: any, formData: FormData) {
    const razon_social = formData.get('razon_social') as string
    const nit_ci = formData.get('nit_ci') as string
    const telefono = formData.get('telefono') as string
    const estado_homologado = formData.get('estado_homologado') === 'on'

    const supabase = await createServerSupabaseClient()

    const { error } = await supabase
        .from('proveedores')
        .update({
            razon_social,
            nit_ci,
            telefono,
            estado_homologado
        })
        .eq('id', id)

    if (error) {
        return { error: error.message, success: false }
    }

    redirect('/admin/proveedores')
}