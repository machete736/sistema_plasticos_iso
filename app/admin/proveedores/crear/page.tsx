import React from 'react';
import FormularioProveedor from './form-proveedor';

export default function CrearProveedorPage() {
    return (
        <div className="p-8 bg-gray-50 min-h-screen flex justify-center items-start pt-10">
            <div className="w-full max-w-xl">
                <div className="mb-6 text-center md:text-left">
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        🚛 Registrar Nuevo Proveedor
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Cláusula 8.4: Registro de proveedores externos aprobados.
                    </p>
                </div>

                <FormularioProveedor />
            </div>
        </div>
    );
}