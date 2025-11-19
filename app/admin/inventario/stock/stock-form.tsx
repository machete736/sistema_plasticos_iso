// admin-panel/app/admin/inventario/stock/stock-form.tsx
'use client'

import React from 'react';
// CORRECCIÓN: Importar desde 'react' en lugar de 'react-dom' si usas Next 15
import { useActionState } from 'react'; 
import { updateStock } from './actions';

interface StockFormProps {
    productId: number;
    sucursalId: number;
    initialStock: number;
    isReadOnly: boolean;
}

// Estado inicial para el hook
const initialState = {
    error: undefined as string | undefined, 
    success: false,
}

export default function StockForm({ productId, sucursalId, initialStock, isReadOnly }: StockFormProps) {
    
    const [state, formAction] = useActionState(updateStock, initialState)
    const [currentStock, setCurrentStock] = React.useState(initialStock);
    
    React.useEffect(() => {
        if (state.success) {
            console.log(`Stock actualizado con éxito`);
            // Opcional: Podrías resetear el flag de éxito aquí si fuera necesario
        }
    }, [state.success]);

    // Icono simple de estado
    const StatusIcon = () => {
        if (state.error) return <span title={state.error} className="text-red-500 font-bold ml-2 cursor-help">❌</span>;
        if (state.success) return <span className="text-green-500 font-bold ml-2">✅</span>;
        return null;
    };
    
    const inputId = `stock-${productId}-${sucursalId}`;

    return (
        <form action={formAction} className="flex items-center justify-center space-x-2">
            <input type="hidden" name="producto_id" value={productId} />
            <input type="hidden" name="sucursal_id" value={sucursalId} />
            
            <input
                type="number"
                id={inputId}
                name="cantidad_actual"
                defaultValue={initialStock}
                min="0"
                required
                readOnly={isReadOnly}
                onChange={(e) => setCurrentStock(parseInt(e.target.value) || 0)}
                className={`w-20 text-center border ${isReadOnly ? 'bg-gray-100' : 'bg-white hover:border-blue-400'} rounded-md p-1 text-sm`}
            />
            
            {!isReadOnly && (
                <button
                    type="submit"
                    className="bg-blue-500 text-white p-1 rounded-md text-xs hover:bg-blue-600 transition"
                    title="Guardar"
                >
                    💾
                </button>
            )}
            
            <StatusIcon />
        </form>
    );
}