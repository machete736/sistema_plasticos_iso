'use server'

import { createServerSupabaseClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

type FormState = {
    error: string | undefined;
    success: boolean;
}

export async function crearProveedor(prevState: FormState, formData: FormData): Promise<FormState> {
    // 1. Obtener datos
    const razon_social = formData.get('razon_social') as string
    const nit_ci = formData.get('nit_ci') as string
    const telefono = formData.get('telefono') as string
    
    // Validación básica
    if (!razon_social || !nit_ci) {
        return { error: 'La Razón Social y el NIT/CI son obligatorios.', success: false }
    }

    const supabase = await createServerSupabaseClient()

    // 2. Insertar en Base de Datos
    const { error } = await supabase
        .from('proveedores')
        .insert({
            razon_social,
            nit_ci,
            telefono,
            calificacion_promedio: 5.00, 
            estado_homologado: true 
        })

    if (error) {
        console.error("Error DB:", error.message)
        return { error: `Error al guardar: ${error.message}`, success: false }
    }

    // 3. Redireccionar CON MENSAJE para el Toast 🎉
    // Codificamos el texto para que la URL lo entienda
    const mensaje = encodeURIComponent('Proveedor registrado exitosamente. ✅');
    redirect(`/admin/proveedores?success=${mensaje}`)
}