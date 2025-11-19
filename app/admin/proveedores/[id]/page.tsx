import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import FormularioEditarProveedor from './form-editar-proveedor';

export default async function EditarProveedorPage({ params }: { params: { id: string } }) {
    const { id } = await params;
    const supabase = await createServerSupabaseClient();

    const { data: proveedor } = await supabase
        .from('proveedores')
        .select('*')
        .eq('id', id)
        .single();

    if (!proveedor) return <div>Proveedor no encontrado</div>;

    return (
        <div className="p-8 bg-gray-50 min-h-screen flex justify-center pt-10">
            <div className="w-full max-w-lg">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">✏️ Editar Proveedor</h1>
                <FormularioEditarProveedor proveedor={proveedor} />
            </div>
        </div>
    );
}