// admin-panel/app/admin/calidad/no-conformidades/page.tsx
import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function ListadoCalidadPage() {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect('/login');

    // --- Consulta a Supabase ---
    // Traemos las NCs y hacemos un JOIN con la tabla 'productos' para saber cuál falló
    const { data: noConformidades, error } = await supabase
        .from('calidad_no_conformidades')
        .select(`
            *,
            productos (
                nombre,
                sku
            )
        `)
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Error fetching NCs:", error);
    }

    // Función auxiliar para colores de estado
    const getStatusColor = (estado: string) => {
        switch (estado) {
            case 'ABIERTO': return 'bg-red-100 text-red-800 border-red-200';
            case 'EN_ANALISIS': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'CERRADO': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        🛡️ Gestión de Calidad (ISO)
                    </h1>
                    <p className="text-gray-600 mt-1">
                        Control de No Conformidades y Acciones Correctivas.
                    </p>
                </div>
                <Link 
                    href="/admin/calidad/no-conformidades/reportar"
                    className="bg-red-600 text-white px-4 py-2 rounded-lg shadow hover:bg-red-700 transition flex items-center gap-2"
                >
                    <span>+</span> Reportar Falla
                </Link>
            </div>

            {/* Tabla de Registros */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Origen</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto Afectado</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descripción Falla</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                            <th className="px-6 py-3 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {noConformidades && noConformidades.length > 0 ? (
                            noConformidades.map((nc) => (
                                <tr key={nc.id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(nc.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-700">
                                        {nc.origen.replace('_', ' ')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                        {/* Manejo seguro: Si producto es null (falla general) mostramos guión */}
                                        {nc.productos ? (
                                            <div>
                                                <span className="font-bold">{nc.productos.sku}</span>
                                                <br/>
                                                <span className="text-xs">{nc.productos.nombre}</span>
                                            </div>
                                        ) : (
                                            <span className="text-gray-400 italic">-- General --</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate" title={nc.descripcion_falla}>
                                        {nc.descripcion_falla}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(nc.estado)}`}>
                                            {nc.estado.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <Link 
                                            href={`/admin/calidad/no-conformidades/${nc.id}`}
                                            className="text-indigo-600 hover:text-indigo-900 font-bold"
                                        >
                                            Gestionar →
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                                    ✅ No hay No Conformidades registradas. ¡Buen trabajo!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}