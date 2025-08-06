// client/src/admin/pages/Dashboard.js

import React, { useState, useEffect } from 'react';
import { productAPI, orderAPI, customOrderAPI } from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    todayOrders: 0,
    todayRevenue: 0,
    totalProducts: 0,
    pendingOrders: 0,
    pendingTestimonials: 0,
    totalCustomOrders: 0
  });
  
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Buscar dados em paralelo
      const [productsRes, ordersRes, customOrdersRes] = await Promise.all([
        productAPI.getAllProducts(),
        orderAPI.getOrders(),
        customOrderAPI.getOrders()
      ]);

      // Calcular estatísticas
      const products = productsRes.data;
      const orders = ordersRes.data;
      const customOrders = customOrdersRes.data.orders;

      // Calcular vendas de hoje
      const today = new Date().toDateString();
      const todayOrders = orders.filter(order => 
        new Date(order.createdAt).toDateString() === today
      );
      
      const todayRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);

      // Contar pedidos pendentes de encomendas
      const pendingCustomOrders = customOrders.filter(order => order.status === 'pending').length;

      // Contar depoimentos pendentes (vamos adicionar isso depois)
      // Por enquanto vamos simular

      setStats({
        todayOrders: todayOrders.length,
        todayRevenue: todayRevenue,
        totalProducts: products.length,
        pendingOrders: pendingCustomOrders,
        pendingTestimonials: 0, // Implementar depois
        totalCustomOrders: customOrders.length
      });

      // Últimos pedidos (limitar a 5)
      const lastOrders = orders
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

      setRecentOrders(lastOrders);
      setLoading(false);
    } catch (err) {
      console.error('Erro ao buscar dados do dashboard:', err);
      setLoading(false);
    }
  };

  const getStatus Badge = (status) => {
    const statusMap = {
      'pending': { text: 'Pendente', class: 'bg-yellow-100 text-yellow-800' },
      'confirmed': { text: 'Confirmado', class: 'bg-blue-100 text-blue-800' },
      'preparing': { text: 'Preparando', class: 'bg-indigo-100 text-indigo-800' },
      'ready': { text: 'Pronto', class: 'bg-purple-100 text-purple-800' },
      'delivered': { text: 'Entregue', class: 'bg-green-100 text-green-800' },
      'cancelled': { text: 'Cancelado', class: 'bg-red-100 text-red-800' }
    };
    
    const statusInfo = statusMap[status] || { text: status, class: 'bg-gray-100 text-gray-800' };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs ${statusInfo.class}`}>
        {statusInfo.text}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-pink-500">Carregando dashboard...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-pink-500">
          <div className="text-3xl font-bold text-pink-500">{stats.todayOrders}</div>
          <div className="text-gray-600 mt-2">Pedidos Hoje</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <div className="text-3xl font-bold text-green-500">
            R$ {stats.todayRevenue.toFixed(2).replace('.', ',')}
          </div>
          <div className="text-gray-600 mt-2">Vendas Hoje</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <div className="text-3xl font-bold text-blue-500">{stats.totalProducts}</div>
          <div className="text-gray-600 mt-2">Total de Produtos</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <div className="text-3xl font-bold text-yellow-500">{stats.pendingOrders}</div>
          <div className="text-gray-600 mt-2">Encomendas Pendentes</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <div className="text-3xl font-bold text-purple-500">{stats.totalCustomOrders}</div>
          <div className="text-gray-600 mt-2">Total de Encomendas</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-indigo-500">
          <div className="text-3xl font-bold text-indigo-500">{stats.pendingTestimonials}</div>
          <div className="text-gray-600 mt-2">Depoimentos Pendentes</div>
        </div>
      </div>
      
      {/* Últimos Pedidos */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Últimos Pedidos</h2>
          <button 
            onClick={fetchDashboardData}
            className="text-pink-500 hover:text-pink-600 text-sm"
          >
            Atualizar
          </button>
        </div>
        
        {recentOrders.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            Nenhum pedido registrado ainda
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4">Cliente</th>
                  <th className="text-left py-3 px-4">Itens</th>
                  <th className="text-left py-3 px-4">Valor</th>
                  <th className="text-left py-3 px-4">Data</th>
                  <th className="text-left py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="font-medium">{order.customer?.name || 'Cliente Anônimo'}</div>
                      <div className="text-sm text-gray-600">{order.customer?.email || ''}</div>
                    </td>
                    <td className="py-3 px-4">
                      {order.items?.length || 0} {order.items?.length === 1 ? 'item' : 'itens'}
                    </td>
                    <td className="py-3 px-4 font-medium">
                      R$ {order.total?.toFixed(2).replace('.', ',') || '0,00'}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(order.status || 'pending')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {/* Atalhos Rápidos */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <a 
          href="/admin/produtos" 
          className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition flex items-center"
        >
          <span className="text-2xl mr-3">🍰</span>
          <div>
            <div className="font-bold text-gray-800">Gerenciar Produtos</div>
            <div className="text-sm text-gray-600">Adicionar, editar ou remover produtos</div>
          </div>
        </a>
        
        <a 
          href="/admin/encomendas" 
          className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition flex items-center"
        >
          <span className="text-2xl mr-3">🎂</span>
          <div>
            <div className="font-bold text-gray-800">Encomendas</div>
            <div className="text-sm text-gray-600">Ver e gerenciar encomendas</div>
          </div>
        </a>
        
        <a 
          href="/admin/configuracoes" 
          className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition flex items-center"
        >
          <span className="text-2xl mr-3">⚙️</span>
          <div>
            <div className="font-bold text-gray-800">Configurações</div>
            <div className="text-sm text-gray-600">Personalizar sua loja</div>
          </div>
        </a>
      </div>
    </div>
  );
};

export default AdminDashboard;