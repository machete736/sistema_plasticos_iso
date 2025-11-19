// admin-panel/app/admin/calidad/no-conformidades/[id]/page.tsx
import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import { redirect } from 'next/navigation';
import FormularioResolucion from './form-resolucion'; // Componente Cliente

export default async function DetalleNCPage({ params }: { params: { id: string } }) {
    // En Next.js 15, params es una promesa, hay que esperarla
    const { id } = await params; 

    const supabase = await createServerSupabaseClient();

    // 1. Obtener el detalle completo de la No Conformidad
    const { data: nc, error } = await supabase
        .from('calidad_no_conformidades')
        .select(`
            *,
            productos ( nombre, sku ),
            perfiles:usuario_reporta_id ( nombre_completo ) 
        `)
        .eq('id', id)
        .single();

    if (error || !nc) {
        return <div className="p-8 text-red-500">Error: No se encontró el registro.</div>;
    }

    const esCerrado = nc.estado === 'CERRADO';

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            
            {/* Encabezado */}
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Gestión de No Conformidad
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">ID: {nc.id}</p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-bold border ${esCerrado ? 'bg-green-100 text-green-800 border-green-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
                    {nc.estado}
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* COLUMNA IZQUIERDA: El Reporte Original (Solo Lectura) */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
                        📋 Reporte Original
                    </h2>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase">Fecha Reporte</label>
                            <p className="text-gray-800">{new Date(nc.created_at).toLocaleString()}</p>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase">Reportado Por</label>
                            <p className="text-gray-800">{nc.perfiles?.nombre_completo || 'Desconocido'}</p>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase">Origen</label>
                            <p className="text-gray-800 font-medium">{nc.origen}</p>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase">Producto Afectado</label>
                            <p className="text-gray-800">
                                {nc.productos ? `${nc.productos.sku} - ${nc.productos.nombre}` : 'N/A (Falla General)'}
                            </p>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase">Cantidad</label>
                            <p className="text-gray-800">{nc.cantidad_afectada}</p>
                        </div>
                        <div className="bg-red-50 p-3 rounded-lg border border-red-100">
                            <label className="text-xs font-bold text-red-400 uppercase">Descripción de la Falla</label>
                            <p className="text-red-900 mt-1">{nc.descripcion_falla}</p>
                        </div>
                    </div>
                </div>

                {/* COLUMNA DERECHA: El Análisis y Solución (Formulario) */}
                <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
                    <h2 className="text-lg font-semibold text-blue-800 mb-4 border-b pb-2">
                        🛠️ Análisis y Acción Correctiva (ISO 10.2)
                    </h2>

                    {esCerrado ? (
                        // Si ya está cerrado, mostramos la solución (Solo Lectura)
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase">Causa Raíz Detectada</label>
                                <p className="text-gray-800">{nc.causa_raiz}</p>
                            </div>
                            <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                                <label className="text-xs font-bold text-green-600 uppercase">Acción Correctiva Implementada</label>
                                <p className="text-green-900 mt-1">{nc.accion_correctiva}</p>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase">Costo de No Calidad</label>
                                <p className="text-gray-800 font-bold">${nc.costo_no_calidad}</p>
                            </div>
                        </div>
                    ) : (
                        // Si está ABIERTO, mostramos el formulario para resolver
                        <FormularioResolucion id={nc.id} />
                    )}
                </div>

            </div>
        </div>
    );
}