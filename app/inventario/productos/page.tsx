// admin-panel/app/admin/inventario/productos/page.tsx
import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import { redirect } from 'next/navigation';

// Definición simple del tipo (debe coincidir con tu tabla 'productos')
type Producto = {
    id: number;
    nombre: string;
    sku: string;
    precio_venta: number;
    // Estos campos serán calculados en futuros pasos
    stock_total: number; 
    sucursales: number; 
};

export default async function ProductosPage() {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return redirect('/login');
    }
    
    // --- 1. Fetch de Productos (Catálogo Maestro) ---
    const { data: productos, error } = await supabase
        .from('productos')
        .select('id, nombre, sku, precio_venta'); 

    if (error) {
        console.error("Error al cargar productos:", error.message);
    }

    // Adaptar los datos a la estructura del componente
    const dataDisplay: Producto[] = productos?.map(p => ({
        id: p.id,
        nombre: p.nombre,
        sku: p.sku,
        precio_venta: p.precio_venta,
        stock_total: 0, // Placeholder: La lógica de stock viene después
        sucursales: 0, // Placeholder
    })) || [];


    return (
        <div className="p-8 bg-white min-h-screen">
            <header className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    📦 Catálogo Maestro de Productos
                </h1>
                <a 
                    href="/admin/inventario/productos/crear"
                    className="bg-green-600 text-white p-2 px-4 rounded-lg shadow-md hover:bg-green-700 transition"
                >
                    + Nuevo Producto
                </a>
            </header>

            <p className="text-gray-600 mb-6">
                Gestión del catálogo maestro. Clave para la trazabilidad y la definición de la oferta comercial.
            </p>

            <div className="overflow-x-auto bg-white border rounded-lg shadow-sm">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                SKU
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Nombre
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Precio Venta
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Stock Total
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Sucursales
                            </th>
                            <th className="px-6 py-3"></th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {dataDisplay.length > 0 ? (
                            dataDisplay.map((producto) => (
                                <tr key={producto.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {producto.sku}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {producto.nombre}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${producto.precio_venta.toFixed(2)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {producto.stock_total} unid.
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {producto.sucursales}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <a href={`/admin/inventario/productos/${producto.id}`} className="text-indigo-600 hover:text-indigo-900">
                                            Ver/Editar
                                        </a>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                                    No hay productos en el catálogo maestro.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}