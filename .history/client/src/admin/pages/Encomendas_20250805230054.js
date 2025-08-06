// client/src/admin/pages/Encomendas.js

import React, { useState, useEffect, useCallback } from 'react';
import { customOrderAPI } from '../../services/api';

const AdminEncomendas = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  // buscar encomendas sempre que o filtro mudar
  const fetchOrders = useCallback(async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await customOrderAPI.getOrders(params);
      setOrders(response.data.orders);
    } catch (err) {
      console.error('Erro ao buscar encomendas:', err);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await customOrderAPI.updateOrder(orderId, { status: newStatus });
      setOrders(prev =>
        prev.map(order => (order._id === orderId ? response.data : order))
      );
    } catch (err) {
      alert('Erro ao atualizar status');
    }
  };

  const deleteOrder = async (orderId) => {
    if (window.confirm('Tem certeza que deseja deletar esta encomenda?')) {
      try {
        await customOrderAPI.deleteOrder(orderId);
        fetchOrders();
      } catch (err) {
        alert('Erro ao deletar encomenda');
      }
    }
  };

  const getStatusName = status => {
    const statuses = {
      pending: 'Pendente',
      contacted: 'Contatado',
      'quote-sent': 'Orçamento Enviado',
      confirmed: 'Confirmado',
      preparing: 'Em Preparação',
      ready: 'Pronto',
      delivered: 'Entregue',
      cancelled: 'Cancelado'
    };
    return statuses[status] || status;
  };

  const getStatusColor = status => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      contacted: 'bg-blue-100 text-blue-800',
      'quote-sent': 'bg-purple-100 text-purple-800',
      confirmed: 'bg-green-100 text-green-800',
      preparing: 'bg-indigo-100 text-indigo-800',
      ready: 'bg-teal-100 text-teal-800',
      delivered: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getEventTypeName = eventType => {
    const types = {
      aniversario: 'Aniversário',
      casamento: 'Casamento',
      'festa-infantil': 'Festa Infantil',
      corporativo: 'Evento Corporativo',
      outro: 'Outro'
    };
    return types[eventType] || eventType;
  };

  const filteredOrders = orders.filter(order => {
    if (!search) return true;
    const term = search.toLowerCase();
    return (
      order.customer.name.toLowerCase().includes(term) ||
      order.customer.email.toLowerCase().includes(term) ||
      order._id.toString().toLowerCase().includes(term)
    );
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-primary">Carregando encomendas...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Encomendas Personalizadas
        </h1>
        <div className="text-sm text-gray-600">Total: {orders.length} encomendas</div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-full text-sm ${
                filter === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-3 py-1 rounded-full text-sm ${
                filter === 'pending'
                  ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              Pendentes
            </button>
            <button
              onClick={() => setFilter('confirmed')}
              className={`px-3 py-1 rounded-full text-sm ${
                filter === 'confirmed'
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              Confirmadas
            </button>
            <button
              onClick={() => setFilter('preparing')}
              className={`px-3 py-1 rounded-full text-sm ${
                filter === 'preparing'
                  ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              Preparando
            </button>
          </div>

          <div className="relative">
            <input
              type="text"
              placeholder="Buscar encomendas..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </div>
        </div>
      </div>

      {/* Lista de Encomendas */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Nenhuma encomenda encontrada
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4">Cliente</th>
                  <th className="text-left py-3 px-4">Evento</th>
                  <th className="text-left py-3 px-4">Data</th>
                  <th className="text-left py-3 px-4">Convidados</th>
                  <th className="text-left py-3 px-4">Orçamento</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => (
                  <tr key={order._id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium">{order.customer.name}</div>
                        <div className="text-sm text-gray-600">
                          {order.customer.email}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium">
                        {getEventTypeName(order.eventType)}
                      </div>
                      <div className="text-sm text-gray-600">
                        #{order._id.toString().slice(-6)}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {new Date(order.eventDate).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-3 px-4">{order.guests}</td>
                    <td className="py-3 px-4">
                      R$ {order.budget.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {getStatusName(order.status)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <select
                          value={order.status}
                          onChange={e =>
                            updateOrderStatus(order._id, e.target.value)
                          }
                          className="text-sm border border-gray-300 rounded px-2 py-1"
                        >
                          <option value="pending">Pendente</option>
                          <option value="contacted">Contatado</option>
                          <option value="quote-sent">
                            Orçamento Enviado
                          </option>
                          <option value="confirmed">Confirmado</option>
                          <option value="preparing">Preparando</option>
                          <option value="ready">Pronto</option>
                          <option value="delivered">Entregue</option>
                          <option value="cancelled">Cancelado</option>
                        </select>
                        <button
                          onClick={() => deleteOrder(order._id)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          Deletar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminEncomendas;