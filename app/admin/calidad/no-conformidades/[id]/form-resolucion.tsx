// admin-panel/app/admin/calidad/no-conformidades/[id]/form-resolucion.tsx
'use client'

import React from 'react';
import { useActionState } from 'react'; 
import { resolverNoConformidad } from './actions';

const initialState = {
    error: undefined as string | undefined, 
    success: false,
}

export default function FormularioResolucion({ id }: { id: string }) {
    // Currying: Pre-cargamos el ID en la función del server action
    const resolverConId = resolverNoConformidad.bind(null, id);
    const [state, formAction] = useActionState(resolverConId, initialState);

    return (
        <form action={formAction} className="space-y-6">
            <div className="p-4 bg-blue-50 rounded-md text-sm text-blue-800 mb-4">
                Analice por qué ocurrió el problema y defina una acción para evitar que se repita.
            </div>

            {/* 1. Causa Raíz */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Causa Raíz (Los 5 Porqués) *</label>
                <textarea 
                    name="causa_raiz" 
                    rows={3} 
                    required
                    placeholder="Ej: El personal nuevo no conocía el límite de apilamiento..."
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
                ></textarea>
            </div>

            {/* 2. Acción Correctiva */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Acción Correctiva *</label>
                <textarea 
                    name="accion_correctiva" 
                    rows={3} 
                    required
                    placeholder="Ej: Se realizó capacitación y se colocó señalética en el almacén..."
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
                ></textarea>
            </div>

            {/* 3. Costo */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Costo de la No Calidad (Pérdida estimada)</label>
                <div className="relative mt-1 rounded-md shadow-sm">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <span className="text-gray-500 sm:text-sm">$</span>
                    </div>
                    <input
                        type="number"
                        name="costo_no_calidad"
                        defaultValue="0"
                        min="0"
                        step="0.01"
                        className="block w-full rounded-md border-gray-300 pl-7 p-2 focus:border-blue-500 focus:ring-blue-500"
                    />
                </div>
            </div>

            {state.error && (
                <div className="text-red-600 text-sm font-medium">
                    {state.error}
                </div>
            )}

            <button 
                type="submit" 
                className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 font-bold transition shadow-lg flex justify-center items-center gap-2"
            >
                <span>✓</span> Cerrar Caso y Guardar
            </button>
        </form>
    );
}