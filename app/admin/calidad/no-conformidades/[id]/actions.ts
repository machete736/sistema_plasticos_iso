// admin-panel/app/admin/calidad/no-conformidades/[id]/actions.ts
'use server'

import { createServerSupabaseClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

type FormState = {
    error: string | undefined;
    success: boolean;
}

export async function resolverNoConformidad(
    id: string, // Recibimos el ID de la NC
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    
    const causa_raiz = formData.get('causa_raiz') as string
    const accion_correctiva = formData.get('accion_correctiva') as string
    const costo = parseFloat(formData.get('costo_no_calidad') as string)

    // 1. Validación ISO (No se puede cerrar sin análisis)
    if (!causa_raiz || !accion_correctiva) {
        return { 
            error: 'Para cerrar el caso, debe definir la Causa Raíz y la Acción Correctiva.', 
            success: false 
        }
    }

    const supabase = await createServerSupabaseClient()

    // 2. Actualizar el registro
    const { error } = await supabase
        .from('calidad_no_conformidades')
        .update({
            causa_raiz,
            accion_correctiva,
            costo_no_calidad: isNaN(costo) ? 0 : costo,
            estado: 'CERRADO', // Cambiamos el estado a Cerrado
            // fecha_cierre: new Date().toISOString() (Si tuvieras este campo)
        })
        .eq('id', id)

    if (error) {
        return { error: error.message, success: false }
    }

    // 3. Redireccionar al listado
    redirect('/admin/calidad/no-conformidades?resolved=true')
}