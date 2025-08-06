// client/src/admin/pages/Dashboard.js

import React from 'react';

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl font-bold text-pink-500">24</div>
          <div className="text-gray-600 mt-2">Pedidos Hoje</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl font-bold text-green-500">R$ 2.450</div>
          <div className="text-gray-600 mt-2">Vendas Hoje</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl font-bold text-blue-500">12</div>
          <div className="text-gray-600 mt-2">Novos Clientes</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl font-bold text-purple-500">8</div>
          <div className="text-gray-600 mt-2">Encomendas</div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Últimos Pedidos</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Cliente</th>
                <th className="text-left py-3 px-4">Itens</th>
                <th className="text-left py-3 px-4">Valor</th>
                <th className="text-left py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3 px-4">Maria Silva</td>
                <td className="py-3 px-4">2 itens</td>
                <td className="py-3 px-4">R$ 56,90</td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                    Entregue
                  </span>
                </td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4">João Santos</td>
                <td className="py-3 px-4">1 item</td>
                <td className="py-3 px-4">R$ 29,90</td>
                <td className="py-3 px-4">
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">
                    Preparando
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;