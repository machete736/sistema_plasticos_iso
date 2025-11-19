'use client'

// ⚠️ Recuerda: En Next 15 importamos de 'react', NO de 'react-dom'
import { useActionState } from 'react' 
import { crearSucursal } from './actions'

export default function CrearSucursalPage() {
    const [state, formAction] = useActionState(crearSucursal, { error: '' })

    return (
        <div className="p-8 bg-gray-50 min-h-screen flex justify-center items-start pt-20">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg border border-gray-200">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">
                    🏢 Registrar Nueva Sucursal
                </h1>

                <form action={formAction} className="space-y-5">
                    
                    {/* Nombre */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la Sucursal *</label>
                        <input 
                            name="nombre" 
                            required 
                            placeholder="Ej: Sucursal Norte, Tienda Centro..."
                            className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                        />
                    </div>

                    {/* Dirección */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                        <input 
                            name="direccion" 
                            placeholder="Av. Blanco Galindo Km 5..."
                            className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                        />
                    </div>

                    {/* Checkbox Bodega Central */}
                    <div className="flex items-center gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                        <input 
                            type="checkbox" 
                            name="es_bodega_central" 
                            id="bodega"
                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="bodega" className="text-sm text-gray-800 font-medium cursor-pointer">
                            ¿Es esta la Bodega Central?
                            <p className="text-xs text-gray-500 font-normal">
                                Márcalo si aquí llega la mercadería de los proveedores.
                            </p>
                        </label>
                    </div>

                    {/* Error */}
                    {state.error && (
                        <div className="p-3 bg-red-100 text-red-700 text-sm rounded-md">
                            Error: {state.error}
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-md"
                    >
                        Guardar Sucursal
                    </button>
                </form>
            </div>
        </div>
    )
}