'use client'

// Importamos de 'react' (Next 15 stable)
import { useActionState } from 'react'; 
import { actualizarSucursal } from './actions';
import Link from 'next/link';

export default function FormularioEditar({ sucursal }: { sucursal: any }) {
    // "Bind" nos permite pasar el ID a la server action sin ponerlo en un input hidden inseguro
    const actualizarConId = actualizarSucursal.bind(null, sucursal.id);
    const [state, formAction] = useActionState(actualizarConId, { error: '', success: false });

    return (
        <form action={formAction} className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 space-y-6">
            
            {/* Nombre */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                <input 
                    name="nombre" 
                    defaultValue={sucursal.nombre}
                    required 
                    className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
            </div>

            {/* Dirección */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                <input 
                    name="direccion" 
                    defaultValue={sucursal.direccion}
                    className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Switch Activo / Inactivo (Dar de Baja) */}
                <div className={`p-4 rounded-lg border ${sucursal.activo ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input 
                            type="checkbox" 
                            name="activo" 
                            defaultChecked={sucursal.activo}
                            className="w-5 h-5 accent-green-600"
                        />
                        <span className="text-sm font-bold text-gray-800">
                            ¿Sucursal Operativa?
                        </span>
                    </label>
                    <p className="text-xs text-gray-500 mt-1 ml-8">
                        Desmarcar para dar de baja (mantiene historial).
                    </p>
                </div>

                {/* Switch Bodega */}
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input 
                            type="checkbox" 
                            name="es_bodega_central" 
                            defaultChecked={sucursal.es_bodega_central}
                            className="w-5 h-5 accent-yellow-600"
                        />
                        <span className="text-sm font-bold text-gray-800">
                            Bodega Central
                        </span>
                    </label>
                </div>
            </div>

            {state.error && (
                <div className="p-3 bg-red-100 text-red-700 text-sm rounded-md">
                    Error: {state.error}
                </div>
            )}

            <div className="flex gap-3 pt-4">
                <Link 
                    href="/admin/sucursales"
                    className="flex-1 py-3 text-center border border-gray-300 rounded-lg text-gray-600 font-medium hover:bg-gray-50"
                >
                    Cancelar
                </Link>
                <button 
                    type="submit" 
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-md"
                >
                    Guardar Cambios
                </button>
            </div>
        </form>
    );
}