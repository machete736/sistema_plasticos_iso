'use client'

import { useActionState } from 'react' // Next.js 15
import { crearProveedor } from './actions'
import Link from 'next/link'

const initialState = {
    error: undefined as string | undefined,
    success: false
}

export default function FormularioProveedor() {
    const [state, formAction] = useActionState(crearProveedor, initialState)

    return (
        <form action={formAction} className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 space-y-6">
            
            {/* Razón Social */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Razón Social / Nombre *
                </label>
                <input 
                    name="razon_social" 
                    required 
                    placeholder="Ej: Plásticos Industriales S.A."
                    className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
            </div>

            {/* NIT / CI */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    NIT o CI *
                </label>
                <input 
                    name="nit_ci" 
                    required 
                    placeholder="Ej: 1020304050"
                    className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
                <p className="text-xs text-gray-500 mt-1">
                    Identificación fiscal necesaria para facturación y ISO 8.4.
                </p>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Teléfono / Contacto
                </label>
                <input 
                    name="telefono" 
                    placeholder="Ej: 777-12345"
                    className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
            </div>

            {/* Mensaje de Error */}
            {state.error && (
                <div className="p-3 bg-red-100 border border-red-200 text-red-700 text-sm rounded-md">
                    ⚠️ {state.error}
                </div>
            )}

            {/* Botones */}
            <div className="flex gap-3 pt-4">
                <Link 
                    href="/admin/proveedores"
                    className="flex-1 py-3 text-center border border-gray-300 rounded-lg text-gray-600 font-medium hover:bg-gray-50"
                >
                    Cancelar
                </Link>
                <button 
                    type="submit" 
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-md"
                >
                    Guardar Proveedor
                </button>
            </div>
        </form>
    )
}