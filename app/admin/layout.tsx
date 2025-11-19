// admin-panel/app/admin/layout.tsx
import React from 'react';
import Sidebar from './components/sidebar';

export default function AdminLayout({
  children, // Aquí se renderizará la página que estés visitando (Dashboard, Stock, etc.)
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      
      {/* 1. Sidebar Fijo a la izquierda */}
      <Sidebar />

      {/* 2. Contenedor Principal (a la derecha del sidebar) */}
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

        {/* 3. Contenido Dinámico (Aquí cambia la página) */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
        
        {/* Footer simple */}
        <footer className="bg-white border-t p-4 text-center text-xs text-gray-500">
          &copy; 2024 Plásticos ISO 9001 System. Todos los derechos reservados.
        </footer>

      </div>
    </div>
  );
}