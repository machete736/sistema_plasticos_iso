// admin-panel/app/admin/calidad/no-conformidades/reportar/page.tsx
import React from 'react';
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import FormularioReporte from './form-reporte';

// Esta página es de Servidor para cargar los productos disponibles
export default async function ReportarNCPage() {
    const supabase = await createServerSupabaseClient();

    // Cargamos productos para el select (Dropdown)
    const { data: productos } = await supabase
        .from('productos')
        .select('id, nombre, sku');

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="max-w-2xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-red-700 flex items-center gap-2">
                        🚨 Reportar No Conformidad
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Cláusula 8.7: Utilice este formulario para registrar productos dañados, errores de servicio o quejas de clientes.
                    </p>
                </header>

                <div className="bg-white p-8 rounded-xl shadow-lg border border-red-100">
                    <FormularioReporte productos={productos || []} />
                </div>
            </div>
        </div>
    );
}