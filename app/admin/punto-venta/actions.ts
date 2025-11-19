'use server'

import { createServerSupabaseClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

type FormState = {
    error: string | undefined;
    success: boolean;
    lastVentaId?: string;
}

export async function registrarVenta(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    
    // 1. Obtener datos
    const cliente_nombre = formData.get('cliente_nombre') as string
    const nit_factura = formData.get('nit_factura') as string
    const total = parseFloat(formData.get('total_venta') as string)
    const carritoJson = formData.get('carrito_data') as string
    
    // Parseamos el carrito que viene como texto JSON
    const carrito = JSON.parse(carritoJson);

    // 2. Validaciones
    if (carrito.length === 0) {
        return { error: 'El carrito está vacío.', success: false }
    }
    if (!cliente_nombre) {
        return { error: 'El nombre del cliente es obligatorio.', success: false }
    }

    const supabase = await createServerSupabaseClient()
    
    // 3. Obtener usuario (Vendedor)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Usuario no autenticado', success: false }

    // 4. Obtener perfil para saber la Sucursal
    const { data: perfil } = await supabase
        .from('perfiles')
        .select('sucursal_asignada_id')
        .eq('id', user.id)
        .single()
    
    if (!perfil?.sucursal_asignada_id) {
        return { error: 'Vendedor no tiene sucursal asignada.', success: false }
    }

    // --- INICIO TRANSACCIÓN SIMULADA ---
    
    // A. Crear o Buscar Cliente (Simplificado: Creamos uno nuevo por ahora)
    // En un sistema real buscaríamos por NIT primero
    const { data: cliente, error: errorCliente } = await supabase
        .from('clientes')
        .insert({
            nombre_completo: cliente_nombre,
            nit_factura: nit_factura || '0',
        })
        .select()
        .single()

    if (errorCliente) return { error: `Error cliente: ${errorCliente.message}`, success: false }

    // B. Crear la Cabecera de Venta
    const { data: venta, error: errorVenta } = await supabase
        .from('ventas')
        .insert({
            sucursal_id: perfil.sucursal_asignada_id,
            usuario_id: user.id,
            cliente_id: cliente.id,
            total: total,
            estado: 'PAGADO',
            tipo_pago: 'EFECTIVO' // Por ahora fijo, luego pondremos selector
        })
        .select()
        .single()

    if (errorVenta) return { error: `Error venta: ${errorVenta.message}`, success: false }

    // C. Insertar Detalles (Aquí es donde el TRIGGER de resta de stock actuará)
    const detallesAInsertar = carrito.map((item: any) => ({
        venta_id: venta.id,
        producto_id: item.id,
        cantidad: item.cantidad,
        precio_unitario: item.precio_venta,
        // lote_id: null, // Opcional: Para fase 2 (ISO Trazabilidad estricta)
    }))

    const { error: errorDetalles } = await supabase
        .from('venta_detalles')
        .insert(detallesAInsertar)

    if (errorDetalles) {
        // Si falla el detalle, deberíamos borrar la venta (Rollback manual)
        await supabase.from('ventas').delete().eq('id', venta.id)
        return { error: `Error al procesar productos (Stock insuficiente?): ${errorDetalles.message}`, success: false }
    }

    return { success: true, error: undefined, lastVentaId: venta.codigo_venta }
}