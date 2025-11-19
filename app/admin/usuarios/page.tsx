import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import Link from 'next/link';

export default async function UsuariosPage() {
    const supabase = await createServerSupabaseClient();
    
    // Traemos perfil y sucursal (JOIN)
    const { data: usuarios } = await supabase
        .from('perfiles')
        .select(`
            *,
            sucursales ( nombre )
        `)
        .order('created_at', { ascending: false });

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">👥 Gestión de Usuarios</h1>
                <Link 
                    href="/admin/usuarios/crear" 
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow"
                >
                    + Nuevo Empleado
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rol</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sucursal</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha Alta</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {usuarios?.map((u) => (
                            <tr key={u.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{u.nombre_completo}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                                        ${u.rol === 'SUPER_ADMIN' ? 'bg-purple-100 text-purple-800' : 
                                          u.rol === 'GERENTE_TIENDA' ? 'bg-blue-100 text-blue-800' : 
                                          'bg-green-100 text-green-800'}`}>
                                        {u.rol}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {u.sucursales?.nombre || 'N/A (Global)'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(u.created_at).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}