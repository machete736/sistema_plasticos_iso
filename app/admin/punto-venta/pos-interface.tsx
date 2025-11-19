'use client'

import React, { useState, useMemo } from 'react'
import { useActionState } from 'react' 
import { registrarVenta } from './actions'
import { ShoppingCart, Trash2, Plus, Minus, Search } from 'lucide-react'

type Producto = {
    id: number;
    nombre: string;
    sku: string;
    precio_venta: number;
}

const initialState = {
    error: undefined as string | undefined, 
    success: false,
}

export default function PosInterface({ productos }: { productos: Producto[] }) {
    const [state, formAction] = useActionState(registrarVenta, initialState)
    const [carrito, setCarrito] = useState<any[]>([])
    const [busqueda, setBusqueda] = useState('')

    // Reiniciar carrito si la venta fue exitosa
    React.useEffect(() => {
        if (state.success) {
            setCarrito([]);
            alert("✅ Venta registrada con éxito!");
            // Opcional: Imprimir recibo
        }
    }, [state.success]);

    // Filtrar productos (Buscador)
    const productosFiltrados = useMemo(() => {
        return productos.filter(p => 
            p.nombre.toLowerCase().includes(busqueda.toLowerCase()) || 
            p.sku.toLowerCase().includes(busqueda.toLowerCase())
        )
    }, [productos, busqueda])

    // Agregar al carrito
    const agregarProducto = (producto: Producto) => {
        setCarrito(prev => {
            const existe = prev.find(item => item.id === producto.id)
            if (existe) {
                return prev.map(item => 
                    item.id === producto.id 
                        ? { ...item, cantidad: item.cantidad + 1 } 
                        : item
                )
            }
            return [...prev, { ...producto, cantidad: 1 }]
        })
    }

    // Remover del carrito
    const removerProducto = (id: number) => {
        setCarrito(prev => prev.filter(item => item.id !== id))
    }

    // Calcular Total
    const total = carrito.reduce((sum, item) => sum + (item.precio_venta * item.cantidad), 0)

    return (
        <div className="flex h-[calc(100vh-100px)] gap-6">
            
            {/* COLUMNA IZQUIERDA: Catálogo */}
            <div className="w-2/3 flex flex-col">
                {/* Buscador */}
                <div className="mb-4 relative">
                    <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input 
                        type="text" 
                        placeholder="Buscar producto por Nombre o SKU..." 
                        className="w-full pl-10 p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        onChange={(e) => setBusqueda(e.target.value)}
                    />
                </div>

                {/* Grid de Productos */}
                <div className="flex-1 overflow-y-auto grid grid-cols-3 gap-4 p-1">
                    {productosFiltrados.map(prod => (
                        <button 
                            key={prod.id}
                            onClick={() => agregarProducto(prod)}
                            className="bg-white p-4 rounded-xl shadow-sm border hover:border-blue-500 hover:shadow-md transition flex flex-col items-start text-left"
                        >
                            <div className="font-bold text-gray-800">{prod.nombre}</div>
                            <div className="text-xs text-gray-500 mb-2">{prod.sku}</div>
                            <div className="mt-auto text-blue-600 font-bold text-lg">
                                ${prod.precio_venta}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* COLUMNA DERECHA: Carrito y Pago */}
            <div className="w-1/3 bg-white rounded-xl shadow-lg border border-gray-200 flex flex-col">
                <div className="p-4 border-b bg-gray-50 rounded-t-xl">
                    <h2 className="font-bold text-gray-700 flex items-center gap-2">
                        <ShoppingCart size={20} /> Carrito de Venta
                    </h2>
                </div>

                {/* Lista de Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {carrito.length === 0 ? (
                        <div className="text-center text-gray-400 mt-10">Carrito vacío</div>
                    ) : (
                        carrito.map(item => (
                            <div key={item.id} className="flex justify-between items-center border-b pb-2">
                                <div>
                                    <div className="font-medium text-sm">{item.nombre}</div>
                                    <div className="text-xs text-gray-500">${item.precio_venta} x {item.cantidad}</div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-gray-700">
                                        ${(item.precio_venta * item.cantidad).toFixed(2)}
                                    </span>
                                    <button 
                                        onClick={() => removerProducto(item.id)}
                                        className="text-red-400 hover:text-red-600"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Formulario Final */}
                <form action={formAction} className="p-4 bg-gray-50 border-t rounded-b-xl">
                    
                    {/* Input Oculto con el JSON del carrito */}
                    <input type="hidden" name="carrito_data" value={JSON.stringify(carrito)} />
                    <input type="hidden" name="total_venta" value={total} />

                    <div className="space-y-3 mb-4">
                        <input 
                            name="cliente_nombre" 
                            placeholder="Nombre del Cliente" 
                            required 
                            className="w-full p-2 border rounded text-sm"
                        />
                        <input 
                            name="nit_factura" 
                            placeholder="NIT / CI" 
                            className="w-full p-2 border rounded text-sm"
                        />
                    </div>

                    <div className="flex justify-between items-center mb-4 text-xl font-bold text-gray-800">
                        <span>Total:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>

                    {state.error && (
                        <div className="text-red-500 text-xs mb-2">{state.error}</div>
                    )}

                    <button 
                        type="submit"
                        disabled={carrito.length === 0}
                        className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition"
                    >
                        CONFIRMAR VENTA 💵
                    </button>
                </form>
            </div>

        </div>
    )
}