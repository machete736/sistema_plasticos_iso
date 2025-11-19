// admin-panel/app/admin/inventario/productos/crear/page.tsx
'use client'

import React from 'react'
import { useActionState } from 'react' // Usamos el hook corregido

// Importamos la Server Action
import { createProduct } from './actions'

// Definimos el estado inicial
const initialState = {
    error: undefined as string | undefined, 
    success: false,
}

export default function CrearProductoPage() {
    // 1. Usamos useActionState para manejar el estado y la acción del formulario
    const [state, formAction] = useActionState(createProduct, initialState)

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <header className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    ➕ Crear Nuevo Producto
                </h1>
                <p className="text-gray-600 mt-1">
                    Definición de producto para el Catálogo Maestro (ISO Cláusula 8.3: Diseño y Desarrollo).
                </p>
            </header>

            <div className="max-w-3xl bg-white p-8 rounded-xl shadow-lg border border-gray-200">
                
                <form action={formAction} className="space-y-6">
                    
                    {/* Sección de Datos Principales */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">
                                Nombre del Producto *
                            </label>
                            <input
                                type="text"
                                id="nombre"
                                name="nombre"
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="sku" className="block text-sm font-medium text-gray-700">
                                SKU / Código de Trazabilidad *
                            </label>
                            <input
                                type="text"
                                id="sku"
                                name="sku"
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* Sección de Precio */}
                    <div>
                        <label htmlFor="precio_venta" className="block text-sm font-medium text-gray-700">
                            Precio de Venta ($) *
                        </label>
                        <input
                            type="number"
                            id="precio_venta"
                            name="precio_venta"
                            step="0.01"
                            min="0.01"
                            required
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    {/* Sección de Descripción */}
                    <div>
                        <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700">
                            Descripción
                        </label>
                        <textarea
                            id="descripcion"
                            name="descripcion"
                            rows={3}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                        ></textarea>
                    </div>

                    {/* Mensajes de Estado */}
                    {state.error && (
                        <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                            {state.error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Guardar Producto
                    </button>
                </form>

            </div>
        </div>
    )
}