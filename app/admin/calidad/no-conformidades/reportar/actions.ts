'use server'

import { createServerSupabaseClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

type FormState = {
    error: string | undefined;
    success: boolean;
}

export async function reportarNoConformidad(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    
    // 1. Capturar datos del formulario
    const origen = formData.get('origen') as string
    const producto_id = formData.get('producto_id') 
        ? parseInt(formData.get('producto_id') as string) 
        : null
    const descripcion_falla = formData.get('descripcion_falla') as string
    const cantidad_afectada = parseInt(formData.get('cantidad_afectada') as string)

    // 2. Validación ISO (La descripción es obligatoria para el análisis posterior)
    if (!origen || !descripcion_falla || !cantidad_afectada) {
        return { 
            error: 'Debe completar el origen, la descripción y la cantidad.', 
            success: false 
        }
    }

    // 3. Conexión
    const supabase = await createServerSupabaseClient()

    // 4. Obtener usuario actual (para saber QUIÉN reportó - Trazabilidad)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Usuario no autenticado', success: false }

    // 5. Insertar la No Conformidad
    const { error } = await supabase
        .from('calidad_no_conformidades')
        .insert({
            origen, // 'RECLAMO_CLIENTE', 'ALMACEN_INTERNO', etc.
            descripcion_falla,
            producto_id, // Puede ser null si es una falla de proceso general
            cantidad_afectada,
            usuario_reporta_id: user.id,
            estado: 'ABIERTO', // Empieza abierta hasta que se analice
            // accion_inmediata: 'Segregación del producto', (Valor por defecto sugerido)
        })

    if (error) {
        console.error('Error DB:', error.message)
        return { error: `Error al guardar: ${error.message}`, success: false }
    }

    // 6. Redireccionar al listado de Calidad
    redirect('/admin/calidad/no-conformidades?new=true')
}