'use client'

import { useActionState } from 'react' // Hook para Next.js 15
import { crearUsuario } from './actions'
import Link from 'next/link'

// Definimos el tipo de dato para las sucursales que recibimos
type Sucursal = {
    id: string;
    nombre: string;
}

export default function FormularioUsuario({ sucursales }: { sucursales: Sucursal[] }) {
    const [state, formAction] = useActionState(crearUsuario, { error: '' })

    return (
        <form action={formAction} className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 space-y-6">
            
            {/* Nombre Completo */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                <input 
                    name="nombre_completo" 
                    required 
                    placeholder="Ej: Juan Pérez"
                    className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
            </div>

            {/* Email y Contraseña */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
                    <input 
                        type="email"
                        name="email" 
                        required 
                        placeholder="empleado@empresa.com"
                        className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña Inicial</label>
                    <input 
                        type="password"
                        name="password" 
                        required 
                        minLength={6}
                        placeholder="******"
                        className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                    />
                </div>
            </div>

            {/* Rol y Sucursal */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Rol del Sistema</label>
                    <select 
                        name="rol" 
                        required 
                        className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                    >
                        <option value="">-- Seleccionar Rol --</option>
                        <option value="VENDEDOR">Vendedor (Punto de Venta)</option>
                        <option value="GERENTE_TIENDA">Gerente de Tienda (Inventario)</option>
                        <option value="ALMACENERO">Almacenero (Logística)</option>
                        <option value="SUPER_ADMIN">Super Administrador (Todo)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sucursal Asignada</label>
                    <select 
                        name="sucursal_id" 
                        required 
                        className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                    >
                        <option value="">-- Seleccionar Tienda --</option>
                        {sucursales.map((sucursal) => (
                            <option key={sucursal.id} value={sucursal.id}>
                                {sucursal.nombre}
                            </option>
                        ))}
                    </select>
                    <p className="text-xs text-gray-500 mt-1">
                        * Si es Super Admin, la sucursal es referencial.
                    </p>
                </div>
            </div>

            {/* Mensaje de Error */}
            {state?.error && (
                <div className="p-3 bg-red-100 border border-red-200 text-red-700 text-sm rounded-md">
                    ⚠️ Error: {state.error}
                </div>
            )}

            {/* Botones */}
            <div className="flex gap-3 pt-4">
                <Link 
                    href="/admin/usuarios"
                    className="flex-1 py-3 text-center border border-gray-300 rounded-lg text-gray-600 font-medium hover:bg-gray-50"
                >
                    Cancelar
                </Link>
                <button 
                    type="submit" 
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-md"
                >
                    Crear Usuario
                </button>
            </div>
        </form>
    )
}