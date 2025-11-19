// admin-panel/app/admin/inventario/stock/page.tsx
import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import { redirect } from 'next/navigation';
import StockForm from './stock-form'; // Componente de cliente que crearemos después

// --- Fetch de Datos de Servidor ---
async function fetchInventoryData() {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/login');
    }

    // 1. Obtener Perfil del Usuario para Reglas de Seguridad
    const { data: perfil } = await supabase
        .from('perfiles')
        .select('rol, sucursal_asignada_id')
        .eq('id', user.id)
        .single();
    
    // 2. Obtener la lista de Sucursales
    const { data: sucursales, error: sucursalError } = await supabase
        .from('sucursales')
        .select('id, nombre, ubicacion');

    // 3. Obtener la lista de Productos (Catálogo Maestro)
    const { data: productos, error: productoError } = await supabase
        .from('productos')
        .select('id, nombre, sku');
    
    // 4. Obtener el Inventario actual (stock por sucursal)
    const { data: inventario, error: inventarioError } = await supabase
        .from('inventario')
        .select('producto_id, sucursal_id, cantidad_actual');

    if (sucursalError || productoError || inventarioError) {
        console.error("Fetch Error:", sucursalError || productoError || inventarioError);
        // Manejo de error simple
        return { sucursales: [], productos: [], inventario: [] };
    }

    return { 
        sucursales: sucursales || [], 
        productos: productos || [], 
        inventario: inventario || [],
        perfil: perfil,
    };
}


export default async function GestionStockPage() {
    const { sucursales, productos, inventario, perfil } = await fetchInventoryData();

    // Redirección si no es un rol autorizado para ver esta página
    if (perfil?.rol !== 'SUPER_ADMIN' && perfil?.rol !== 'GERENTE_TIENDA') {
        redirect('/admin/unauthorized');
    }

    // Estructurar los datos para la interfaz: 
    // Un mapa de stock para acceder rápidamente por [producto_id]-[sucursal_id]
    const stockMap = new Map();
    inventario.forEach(item => {
        stockMap.set(`${item.producto_id}-${item.sucursal_id}`, item.cantidad_actual);
    });

    // Filtrar sucursales si es GERENTE_TIENDA
    const sucursalesFiltradas = perfil?.rol === 'GERENTE_TIENDA' && perfil.sucursal_asignada_id
        ? sucursales.filter(s => s.id === perfil.sucursal_asignada_id)
        : sucursales;
        
    const esSoloLectura = perfil?.rol === 'VENDEDOR'; // Ejemplo: Los vendedores no pueden ajustar stock

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Inventario - Asignación de Stock por Sucursal
            </h1>
            <p className="text-gray-600 mb-8">
                Cláusula 8.5.2: Identificación y Trazabilidad. Control de la disponibilidad de inventario en cada punto de venta.
            </p>

            <div className="overflow-x-auto bg-white border rounded-lg shadow-xl">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-blue-50">
                        <tr>
                            <th className="sticky left-0 bg-blue-50 px-6 py-3 text-left text-sm font-semibold text-blue-700 uppercase tracking-wider">
                                Producto (SKU)
                            </th>
                            {sucursalesFiltradas.map(s => (
                                <th key={s.id} className="px-4 py-3 text-center text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    {s.nombre}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {productos.map(p => (
                            <tr key={p.id} className="hover:bg-gray-50">
                                <td className="sticky left-0 bg-white px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                                    {p.nombre} <br />
                                    <span className="font-light text-xs text-gray-500">{p.sku}</span>
                                </td>
                                {sucursalesFiltradas.map(s => {
                                    const key = `${p.id}-${s.id}`;
                                    const stock = stockMap.get(key) || 0;
                                    
                                    return (
                                        <td key={key} className="px-4 py-2 whitespace-nowrap text-sm text-gray-700 text-center">
                                            {/* Aquí iría el componente de cliente (StockForm) */}
                                            <StockForm
                                                productId={p.id}
                                                sucursalId={s.id}
                                                initialStock={stock}
                                                isReadOnly={esSoloLectura}
                                            />
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            {productos.length === 0 && (
                <div className="mt-8 text-center text-gray-500 p-4 border rounded-lg bg-white">
                    Aún no hay productos en el catálogo maestro.
                </div>
            )}
        </div>
    );
}