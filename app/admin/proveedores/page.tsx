import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import Link from 'next/link';

export default async function ProveedoresPage() {
    const supabase = await createServerSupabaseClient();
    
    const { data: proveedores } = await supabase
        .from('proveedores')
        .select('*')
        .order('razon_social');

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">🚛 Proveedores</h1>
                    <p className="text-gray-600 text-sm">ISO Cláusula 8.4: Control de suministros externos.</p>
                </div>
                <Link href="/admin/proveedores/crear" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-md transition">
                    + Nuevo Proveedor
                </Link>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Razón Social</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NIT / CI</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teléfono</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Calificación ISO</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {proveedores?.map((prov) => (
                            <tr key={prov.id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-bold text-gray-900">{prov.razon_social}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                    {prov.nit_ci}
                                </td>
                                
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                     {prov.telefono || 'S/N'}
                                </td>

                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <span className="text-yellow-500 mr-1">★</span>
                                        <span className="text-sm font-medium text-gray-900">{prov.calificacion_promedio}/5</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                        prov.estado_homologado ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                        {prov.estado_homologado ? 'HOMOLOGADO' : 'BLOQUEADO'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <Link 
                                        href={`/admin/proveedores/${prov.id}`}
                                        className="text-indigo-600 hover:text-indigo-900 font-semibold hover:underline"
                                    >
                                        Editar ✏️
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {proveedores?.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                                    No hay proveedores registrados.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}