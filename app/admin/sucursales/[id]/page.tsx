import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import FormularioEditar from './form-editar'; // Componente Cliente (lo creamos abajo)
import { redirect } from 'next/navigation';

export default async function EditarSucursalPage({ params }: { params: { id: string } }) {
    // En Next 15 params es promesa
    const { id } = await params;

    const supabase = await createServerSupabaseClient();

    // 1. Buscar los datos actuales
    const { data: sucursal, error } = await supabase
        .from('sucursales')
        .select('*')
        .eq('id', id)
        .single();

    if (error || !sucursal) {
        return <div className="p-8 text-red-500">Error: Sucursal no encontrada.</div>;
    }

    return (
        <div className="p-8 bg-gray-50 min-h-screen flex justify-center items-start pt-10">
            <div className="w-full max-w-lg">
                <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    ✏️ Editar Sucursal
                </h1>
                
                {/* Pasamos los datos actuales al formulario cliente */}
                <FormularioEditar sucursal={sucursal} />
            </div>
        </div>
    );
}