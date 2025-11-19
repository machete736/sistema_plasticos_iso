import React from 'react';
// Importamos la función de conexión al servidor (que ahora es ASYNC para Next.js 16)
import { createServerSupabaseClient } from '@/utils/supabase/server'; 
import { redirect } from 'next/navigation';

// 🚨 CORRECCIÓN: La función principal debe ser ASYNC
export default async function DashboardGlobalPage() {
  
  // 🚨 Usamos await para la conexión 🚨
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  // 1. Verificar Autenticación
  if (!user) {
    redirect('/login');
  }

  // 2. Verificar Rol (Seguridad ISO - Cláusula 5)
  const { data: perfil } = await supabase
    .from('perfiles')
    .select('rol')
    .eq('id', user.id)
    .single();

  if (perfil?.rol !== 'SUPER_ADMIN') {
    redirect('/admin/unauthorized');
  }

  // --- 3. Obtener Indicadores ISO/Negocio ---

  // Obtener No Conformidades Abiertas (Cláusula 10.2)
  const { data: noConformidades } = await supabase
    .from('calidad_no_conformidades')
    .select('id')
    .eq('estado', 'ABIERTO'); 
  const ncAbiertas = noConformidades?.length || 0;

  // Obtener Alertas de Stock (Cláusula 6.1: Riesgos)
  const { data: alertasStock } = await supabase
    .from('inventario')
    .select('id, producto_id, cantidad_actual, sucursal_id')
    .lte('cantidad_actual', 10) // Umbral de stock crítico
    .limit(5);

  // Obtener Total de Sucursales
  const { count: totalSucursales } = await supabase
    .from('sucursales')
    .select('*', { count: 'exact' });

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold mb-8 text-gray-900">
        🌎 Centro de Control Global ISO
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {/* Widget 1: No Conformidades */}
        <div className={`p-6 border rounded-xl shadow-lg transition duration-300 ${ncAbiertas > 0 ? 'bg-red-50 border-red-400' : 'bg-green-50 border-green-400'}`}>
          <h2 className="text-2xl font-semibold mb-2 flex items-center">
            ❌ No Conformidades Abiertas
          </h2>
          <p className={`text-4xl font-bold ${ncAbiertas > 0 ? 'text-red-600' : 'text-green-600'}`}>{ncAbiertas}</p>
          <p className="text-sm text-gray-500 mt-2">
            Cláusula 10.2: Problemas que requieren Acciones Correctivas.
          </p>
        </div>

        {/* Widget 2: Alertas de Inventario Crítico */}
        <div className="p-6 bg-yellow-50 border border-yellow-300 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-2 flex items-center">
            ⚠️ Stock Crítico (Bajo)
          </h2>
          <p className="text-4xl font-bold text-yellow-700">{alertasStock?.length}</p>
          <p className="text-sm text-gray-500 mt-2">
            Cláusula 6.1: Riesgos de Desabastecimiento.
          </p>
        </div>

        {/* Widget 3: Sucursales Activas */}
        <div className="p-6 bg-indigo-50 border border-indigo-300 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-2 flex items-center">
            🏬 Sucursales Activas
          </h2>
          <p className="text-4xl font-bold text-indigo-600">{totalSucursales}</p>
          <p className="text-sm text-gray-500 mt-2">
            Cláusula 4.1: Alcance de la Organización.
          </p>
        </div>

        {/* Widget 4: Tareas Pendientes */}
        <div className="p-6 bg-gray-100 border border-gray-300 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-2 flex items-center">
            ✅ Pendientes
          </h2>
          <p className="text-base font-medium mt-2 text-gray-600">
            Revisar Evaluaciones de Proveedores.
          </p>
          <p className="text-base font-medium text-gray-600">
            Aprobar Traspasos de Inventario.
          </p>
        </div>
      </div>

      {/* Sección de Alertas Detalladas */}
      {alertasStock && alertasStock.length > 0 && (
        <div className="mt-10 p-6 bg-white border border-gray-200 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4 text-yellow-700">Detalle de Stock Bajo</h3>
          <ul>
            {alertasStock.map((alerta) => (
              <li key={alerta.id} className="border-b py-2 text-sm flex justify-between">
                <span>Producto ID: {alerta.producto_id}</span>
                <span className="font-semibold text-red-500">Stock: {alerta.cantidad_actual}</span>
                <span className="text-gray-500">Sucursal ID: {alerta.sucursal_id}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}