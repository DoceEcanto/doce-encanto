// client/src/admin/components/AdminLayout.js

import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-pink-500">Doce Encanto Admin</h1>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <Link 
                to="/admin" 
                className="block py-2 px-4 rounded hover:bg-gray-100 text-gray-700"
              >
                📊 Dashboard
              </Link>
            </li>
            <li>
              <Link 
                to="/admin/produtos" 
                className="block py-2 px-4 rounded hover:bg-gray-100 text-gray-700"
              >
                🍰 Produtos
              </Link>
            </li>
            <li>
              <Link 
                to="/admin/encomendas" 
                className="block py-2 px-4 rounded hover:bg-gray-100 text-gray-700"
              >
                📦 Encomendas
              </Link>
            </li>
            <li>
              <Link 
                to="/admin/promocoes" 
                className="block py-2 px-4 rounded hover:bg-gray-100 text-gray-700"
              >
                🎉 Promoções
              </Link>
            </li>
            <li>
              <Link 
                to="/admin/mensagens" 
                className="block py-2 px-4 rounded hover:bg-gray-100 text-gray-700"
              >
                💬 Mensagens
              </Link>
            </li>
            <li>
              <Link 
                to="/admin/depoimentos" 
                className="block py-2 px-4 rounded hover:bg-gray-100 text-gray-700"
              >
                ⭐ Depoimentos
              </Link>
            </li>
            <li>
              <Link 
                to="/admin/configuracoes" 
                className="block py-2 px-4 rounded hover:bg-gray-100 text-gray-700"
              >
                ⚙️ Configurações
              </Link>
            </li>
            <li className="mt-8">
              <button className="block w-full text-left py-2 px-4 rounded hover:bg-gray-100 text-red-500">
                🚪 Sair
              </button>
            </li>
          </ul>
        </nav>
      </div>
      
      {/* Conteúdo Principal */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm">
          <div className="px-6 py-4 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Painel Administrativo</h2>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Admin</span>
              <div className="w-8 h-8 bg-pink-500 rounded-full"></div>
            </div>
          </div>
        </header>
        
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
