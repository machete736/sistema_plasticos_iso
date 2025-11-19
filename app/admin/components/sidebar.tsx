// admin-panel/app/admin/components/sidebar.tsx
'use client'

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from '@/app/login/actions'; // <--- IMPORTAR LA ACCIÓN
import { 
  LayoutDashboard, 
  Package, 
  ShieldAlert, 
  Store, 
  LogOut,
  Box,
  Users, // Icono para usuarios
  Truck // Icono para proveedores
} from 'lucide-react';

const menuItems = [
  {
    title: 'Dashboard Global',
    href: '/admin/dashboard-global',
    icon: <LayoutDashboard size={20} />
  },
  {
    title: 'Sucursales / Tiendas',
    href: '/admin/sucursales',
    icon: <Store size={20} /> // Asegúrate de importar 'Store' de lucide-react
  },
  {
    title: 'Proveedores (ISO)', // <--- AGREGAMOS ESTO
    href: '/admin/proveedores',
    icon: <Truck size={20} />
  },
  {
    title: 'Catálogo Productos',
    href: '/admin/inventario/productos',
    icon: <Package size={20} />
  },
  {
    title: 'Stock por Sucursal',
    href: '/admin/inventario/stock',
    icon: <Store size={20} />
  },
  {
    title: 'Usuarios y Roles', // <--- AGREGAMOS ESTO
    href: '/admin/usuarios',
    icon: <Users size={20} />
  },
  {
    title: 'Calidad ISO 9001',
    href: '/admin/calidad/no-conformidades',
    icon: <ShieldAlert size={20} />
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col h-screen fixed left-0 top-0 border-r border-gray-800 shadow-xl z-10">
      
      <div className="h-16 flex items-center px-6 border-b border-gray-800 bg-gray-950">
        <Box className="text-blue-500 mr-2" />
        <span className="text-lg font-bold tracking-wide">PLASTICOS ERP</span>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Gestión
        </p>
        
        {menuItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-800 bg-gray-950">
        {/* Botón Funcional de Cerrar Sesión */}
        <button 
            onClick={() => signOut()} // Llamamos a la Server Action
            className="flex items-center w-full px-3 py-2 text-sm font-medium text-red-400 hover:bg-gray-800 hover:text-red-300 rounded-lg transition"
        >
          <LogOut size={20} className="mr-3" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}