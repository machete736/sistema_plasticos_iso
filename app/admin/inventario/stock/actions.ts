// admin-panel/app/admin/inventario/stock/actions.ts
'use server'

import { createServerSupabaseClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

type FormState = {
    error: string | undefined;
    success: boolean;
}

const initialState: FormState = {
    error: undefined,
    success: false,
}

export async function updateStock(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    
    // 1. Obtener datos del formulario
    const producto_id = parseInt(formData.get('producto_id') as string)
    const sucursal_id = parseInt(formData.get('sucursal_id') as string)
    const cantidad_actual = parseInt(formData.get('cantidad_actual') as string)

    // 2. Validación
    if (isNaN(producto_id) || isNaN(sucursal_id) || isNaN(cantidad_actual) || cantidad_actual < 0) {
        return { 
            ...prevState, 
            error: 'Los IDs de producto/sucursal deben ser válidos y la cantidad debe ser un número positivo.', 
        }
    }

    // 3. Conexión a Supabase
    const supabase = await createServerSupabaseClient()

    // 4. Inserción/Actualización del Stock
    // Utilizamos 'upsert' para INSERTAR si no existe la combinación producto/sucursal, 
    // o ACTUALIZAR si ya existe. Esto evita duplicados.
    const { error } = await supabase
        .from('inventario')
        .upsert({
            producto_id,
            sucursal_id,
            cantidad_actual,
        }, { 
            onConflict: 'producto_id, sucursal_id', // Clave compuesta para el conflicto
            ignoreDuplicates: false 
        })
        .select() // Necesario para ejecutar el upsert

    if (error) {
        console.error('Database Error:', error.message)
        return { 
            ...prevState, 
            error: `Error al actualizar el stock: ${error.message}`, 
        }
    }

    // 🚨 El trigger de PostgreSQL se ejecuta AQUÍ automáticamente, 
    // actualizando el stock_total en la tabla 'productos'. 🚨

    // No redirigimos, solo mostramos el éxito
    return { 
        success: true,
        error: undefined
    }
}