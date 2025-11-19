// admin-panel/app/admin/calidad/no-conformidades/reportar/form-reporte.tsx
'use client'

import React from 'react';
import { useActionState } from 'react'; 
import { reportarNoConformidad } from './actions';

type Producto = {
    id: number;
    nombre: string;
    sku: string;
}

const initialState = {
    error: undefined as string | undefined, 
    success: false,
}

export default function FormularioReporte({ productos }: { productos: Producto[] }) {
    const [state, formAction] = useActionState(reportarNoConformidad, initialState);

    return (
        <form action={formAction} className="space-y-6">
            
            {/* 1. Origen de la Falla (Enum de DB) */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Origen del Problema *</label>
                <select 
                    name="origen" 
                    required 
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-red-500 focus:border-red-500"
                >
                    <option value="">-- Seleccione --</option>
                    <option value="ALMACEN_INTERNO">Daño en Almacén Interno</option>
                    <option value="RECLAMO_CLIENTE">Queja / Reclamo de Cliente</option>
                    <option value="RECEPCION_PROVEEDOR">Falla de Proveedor (Recepción)</option>
                    <option value="TRANSPORTE">Daño durante el Transporte</option>
                </select>
            </div>

            {/* 2. Producto Afectado */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Producto Afectado (Opcional)</label>
                <select 
                    name="producto_id" 
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-red-500 focus:border-red-500"
                >
                    <option value="">-- No aplica / Falla general --</option>
                    {productos.map(p => (
                        <option key={p.id} value={p.id}>
                            {p.sku} - {p.nombre}
                        </option>
                    ))}
                </select>
            </div>

            {/* 3. Cantidad */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Cantidad Afectada *</label>
                <input 
                    type="number" 
                    name="cantidad_afectada" 
                    min="1" 
                    defaultValue="1"
                    required 
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-red-500 focus:border-red-500"
                />
            </div>

            {/* 4. Descripción (Evidencia) */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Descripción de la Falla *</label>
                <textarea 
                    name="descripcion_falla" 
                    rows={4} 
                    required
                    placeholder="Describa detalladamente: ¿Qué pasó? ¿Cómo está el producto? (Ej: Tanque con fisura en la base)"
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-red-500 focus:border-red-500"
                ></textarea>
            </div>

            {/* Mensaje de Error */}
            {state.error && (
                <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-md text-sm">
                    ⚠️ {state.error}
                </div>
            )}

            <button 
                type="submit" 
                className="w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 font-semibold transition shadow-md"
            >
                Registrar No Conformidad
            </button>
        </form>
    );
}