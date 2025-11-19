'use client'

import { useActionState } from 'react'
import { actualizarProveedor } from './actions'
import Link from 'next/link'

export default function FormularioEditarProveedor({ proveedor }: { proveedor: any }) {
    const actualizarConId = actualizarProveedor.bind(null, proveedor.id);
    const [state, formAction] = useActionState(actualizarConId, { error: '', success: false });

    return (
        <form action={formAction} className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 space-y-6">
            
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Razón Social</label>
                <input 
                    name="razon_social" 
                    defaultValue={proveedor.razon_social}
                    required 
                    className="w-full border border-gray-300 p-2 rounded-lg outline-none focus:border-blue-500" 
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">NIT / CI</label>
                <input 
                    name="nit_ci" 
                    defaultValue={proveedor.nit_ci}
                    required 
                    className="w-full border border-gray-300 p-2 rounded-lg outline-none focus:border-blue-500" 
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                <input 
                    name="telefono" 
                    defaultValue={proveedor.telefono}
                    className="w-full border border-gray-300 p-2 rounded-lg outline-none focus:border-blue-500" 
                />
            </div>

            {/* Switch de Estado Homologado (ISO) */}
            <div className={`p-4 rounded-lg border ${proveedor.estado_homologado ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                        type="checkbox" 
                        name="estado_homologado" 
                        defaultChecked={proveedor.estado_homologado}
                        className="w-5 h-5 accent-green-600"
                    />
                    <div>
                        <span className="text-sm font-bold text-gray-800">Proveedor Homologado (Aprobado)</span>
                        <p className="text-xs text-gray-500">Desmarcar para bloquear compras a este proveedor.</p>
                    </div>
                </label>
            </div>

            {state.error && <p className="text-red-500 text-sm">{state.error}</p>}

            <div className="flex gap-3 pt-4">
                <Link href="/admin/proveedores" className="flex-1 py-3 text-center border rounded-lg text-gray-600 hover:bg-gray-50">
                    Cancelar
                </Link>
                <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700">
                    Guardar Cambios
                </button>
            </div>
        </form>
    )
}