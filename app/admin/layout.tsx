// admin-panel/app/admin/layout.tsx
import React, { Suspense } from 'react'; // 1. Importar Suspense
import { Toaster } from 'sonner';
import Sidebar from './components/sidebar';
import ToastListener from './components/toast-listener';

export default function AdminLayout({
  children, 
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      
      {/* 2. AGREGAR LOS COMPONENTES DE NOTIFICACIÓN AQUÍ */}
      {/* Toaster es el contenedor visual de las alertas */}
      <Toaster position="top-right" richColors closeButton />
      
      {/* ToastListener escucha la URL. Debe ir en Suspense */}
      <Suspense fallback={null}>
        <ToastListener />
      </Suspense>

      {/* 3. Sidebar Fijo a la izquierda */}
      <Sidebar />

      {/* 4. Contenedor Principal (a la derecha del sidebar) */}
      <div className="flex-1 flex flex-col ml-64 transition-all duration-300">
        
        {/* Navbar Superior (Header) */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-20 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800">
            Sistema de Gestión de Calidad
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                AD
              </div>
              <span className="text-sm font-medium text-gray-700">Administrador</span>
            </div>
          </div>
        </header>

        {/* Contenido Dinámico */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
        
        {/* Footer */}
        <footer className="bg-white border-t p-4 text-center text-xs text-gray-500">
          &copy; 2025 Plásticos ISO 9001 System. Todos los derechos reservados.
        </footer>

      </div>
    </div>
  );
}