// admin-panel/app/admin/usuarios/crear/page.tsx
import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server';
import FormularioUsuario from './form-usuario'; // Importamos el componente cliente

export default async function CrearUsuarioPage() {
    const supabase = await createServerSupabaseClient();
    
    // Consultamos las sucursales para pasarlas al select del formulario
    const { data: sucursales } = await supabase
        .from('sucursales')
        .select('id, nombre')
        .eq('activo', true); // Solo sucursales activas

    return (
        <div className="p-8 bg-gray-50 min-h-screen flex justify-center items-start pt-10">
            <div className="w-full max-w-2xl">
                <div className="mb-6 text-center md:text-left">
                    <h1 className="text-2xl font-bold text-gray-900">
                        👤 Registrar Nuevo Empleado
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Crea un usuario con acceso al sistema y asígnalo a una sucursal.
                    </p>
                </div>

                {/* Renderizamos el formulario cliente pasándole las sucursales */}
                <FormularioUsuario sucursales={sucursales || []} />
            </div>
        </div>
    );
}