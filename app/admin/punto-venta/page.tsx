import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import PosInterface from './pos-interface';

export default async function PuntoVentaPage() {
    const supabase = await createServerSupabaseClient();

    // Obtener productos para vender
    const { data: productos } = await supabase
        .from('productos')
        .select('id, nombre, sku, precio_base') // Ojo: usa precio_base o el campo que definiste para precio
        .eq('activo', true);
    
    // Mapeamos precio_base a precio_venta para el componente
    const productosList = productos?.map(p => ({
        id: p.id,
        nombre: p.nombre,
        sku: p.sku,
        precio_venta: p.precio_base
    })) || [];

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
                🏪 Punto de Venta (POS)
            </h1>
            <PosInterface productos={productosList} />
        </div>
    );
}