// admin-panel/app/admin/inventario/productos/crear/actions.ts
'use server'

import { createServerSupabaseClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

// Definimos la estructura del estado que devolveremos
type FormState = {
    error: string | undefined;
    success: boolean;
}

const initialState: FormState = {
    error: undefined,
    success: false,
}

export async function createProduct(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    
    // 1. Obtener datos del formulario
    const nombre = formData.get('nombre') as string
    const sku = formData.get('sku') as string
    const precio_venta = parseFloat(formData.get('precio_venta') as string)
    const descripcion = formData.get('descripcion') as string

    // 2. Validación de Datos (ISO 8.2: Determinación de Requisitos)
    if (!nombre || !sku || isNaN(precio_venta) || precio_venta <= 0) {
        return { 
            ...prevState, 
            error: 'Todos los campos marcados son obligatorios y el precio debe ser positivo.', 
        }
    }

    // 3. Conexión a Supabase
    const supabase = await createServerSupabaseClient()

    // 4. Inserción del nuevo producto
    const { error } = await supabase
        .from('productos')
        .insert({
            nombre,
            sku,
            precio_venta,
            descripcion,
            // Aquí se pueden añadir otros campos como 'unidad_medida', 'categoria_id', etc.
        })

    if (error) {
        console.error('Database Error:', error.message)
        return { 
            ...prevState, 
            error: `Error de base de datos: Ya existe un producto con el SKU "${sku}".`, 
        }
    }

    // 5. Redirección al listado (éxito)
    redirect('/admin/inventario/productos?success=true')
}