import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import Link from 'next/link';

export default async function SucursalesPage() {
    const supabase = await createServerSupabaseClient();
    
    // Consultamos la tabla que me mostraste
    const { data: sucursales } = await supabase
        .from('sucursales')
        .select('*')
        .order('created_at', { ascending: true });

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">🏢 Gestión de Sucursales</h1>
                    <p className="text-gray-600 text-sm">Define los puntos de venta y bodegas.</p>
                </div>
                <Link 
                    href="/admin/sucursales/crear" 
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-md transition"
                >
                    + Nueva Sucursal
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sucursales?.map((sucursal) => (
                     <div key={sucursal.id} className="bg-white p-6 rounded-xl shadow border border-gray-200 relative overflow-hidden group">
                        
                        {/* Etiqueta Bodega (Igual que antes) */}
                        {sucursal.es_bodega_central && (
                            <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-bl-lg">
                                ⭐ BODEGA CENTRAL
                            </div>
                        )}

                        {/* --- NUEVO: Botón de Editar (aparece arriba a la derecha) --- */}
                        <Link 
                            href={`/admin/sucursales/${sucursal.id}`}
                            className="absolute top-3 right-3 bg-gray-100 p-2 rounded-full text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition opacity-0 group-hover:opacity-100"
                            title="Editar Sucursal"
                        >
                            ✏️
                        </Link>

                        <h3 className="text-xl font-bold text-gray-800 mb-1">{sucursal.nombre}</h3>
                        {/* ... resto de los datos ... */}
                        
                        <div className="mt-4 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <span className={`w-3 h-3 rounded-full ${sucursal.activo ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                <span className="text-sm font-medium text-gray-700">
                                    {sucursal.activo ? 'Activa' : 'De Baja'}
                                </span>
                            </div>
                            
                            {/* Enlace visible de editar */}
                            <Link 
                                href={`/admin/sucursales/${sucursal.id}`}
                                className="text-sm text-blue-600 font-semibold hover:underline"
                            >
                                Gestionar &rarr;
                            </Link>
                        </div>
                    </div>
                ))}

                {(!sucursales || sucursales.length === 0) && (
                    <div className="col-span-3 text-center py-10 text-gray-500 bg-white rounded-lg border border-dashed">
                        No hay sucursales registradas. ¡Crea la primera!
                    </div>
                )}
            </div>
        </div>
    );
}