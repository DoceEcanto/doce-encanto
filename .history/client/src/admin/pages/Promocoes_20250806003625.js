// client/src/admin/pages/Promocoes.js

import React, { useState, useEffect, useCallback } from 'react';
import { promotionAPI } from '../../services/api';
import { Link } from 'react-router-dom';

const AdminPromocoes = () => {
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const fetchPromotions = useCallback(async () => {
    try {
      const params = filter !== 'all' ? { isActive: filter === 'active' } : {};
      const response = await promotionAPI.getAllPromotions(params);
      setPromotions(response.data.promotions);
      setLoading(false);
    } catch (err) {
      console.error('Erro ao buscar promoções:', err);
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchPromotions();
  }, [fetchPromotions]);

  const togglePromotionStatus = async (promotionId, currentStatus) => {
    try {
      const response = await promotionAPI.updatePromotion(promotionId, {
        isActive: !currentStatus
      });
      
      setPromotions(prev =>
        prev.map(promo =>
          promo._id === promotionId ? response.data : promo
        )
      );
      
      alert(`Promoção ${!currentStatus ? 'ativada' : 'desativada'} com sucesso!`);
    } catch (err) {
      alert('Erro ao atualizar status da promoção');
    }
  };

  const deletePromotion = async (promotionId) => {
    if (window.confirm('Tem certeza que deseja deletar esta promoção?')) {
      try {
        await promotionAPI.deletePromotion(promotionId);
        fetchPromotions();
        alert('Promoção deletada com sucesso!');
      } catch (err) {
        alert('Erro ao deletar promoção');
      }
    }
  };

  const getPromotionType = (type) => {
    const types = {
      'percentage': 'Porcentagem',
      'fixed': 'Valor Fixo',
      'buyXgetY': 'Leve X, Pague Y',
      'freeShipping': 'Frete Grátis'
    };
    return types[type] || type;
  };

  const getDiscountDisplay = (promotion) => {
    switch (promotion.type) {
      case 'percentage':
        return `${promotion.discountValue}%`;
      case 'fixed':
        return `R$ ${promotion.discountValue.toFixed(2).replace('.', ',')}`;
      case 'buyXgetY':
        return `Leve ${promotion.buyQuantity}, Pague ${promotion.getQuantity}`;
      case 'freeShipping':
        return 'Frete Grátis';
      default:
        return '-';
    }
  };

  const getStatusBadge = (isActive) => {
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs ${
          isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}
      >
        {isActive ? 'Ativa' : 'Inativa'}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const isExpired = (endDate) => {
    return new Date(endDate) < new Date();
  };

  const filteredPromotions = promotions.filter(promotion => {
    if (!search) return true;
    const searchTerm = search.toLowerCase();
    return (
      promotion.title.toLowerCase().includes(searchTerm) ||
      promotion.description.toLowerCase().includes(searchTerm) ||
      (promotion.promoCode && promotion.promoCode.toLowerCase().includes(searchTerm))
    );
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-primary">Carregando promoções...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Gerenciar Promoções</h1>
        <Link
          to="/admin/promocoes/nova"
          className="bg-primary text-white px-4 py-2 rounded hover:bg-opacity-90 transition flex items-center"
        >
          <span className="mr-2">+</span>
          Nova Promoção
        </Link>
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
              onClick={() => setFilter('active')}
              className={`px-3 py-1 rounded-full text-sm ${
                filter === 'active'
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              Ativas
            </button>
            <button
              onClick={() => setFilter('inactive')}
              className={`px-3 py-1 rounded-full text-sm ${
                filter === 'inactive'
                  ? 'bg-red-100 text-red-800 border border-red-200'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              Inativas
            </button>
          </div>
          
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar promoções..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </div>
        </div>
      </div>
      
      {/* Lista de Promoções */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {filteredPromotions.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Nenhuma promoção encontrada
            <div className="mt-4">
              <Link
                to="/admin/promocoes/nova"
                className="text-primary hover:text-opacity-80"
              >
                Criar sua primeira promoção
              </Link>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4">Promoção</th>
                  <th className="text-left py-3 px-4">Tipo</th>
                  <th className="text-left py-3 px-4">Desconto</th>
                  <th className="text-left py-3 px-4">Período</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredPromotions.map((promotion) => (
                  <tr key={promotion._id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="font-medium">{promotion.title}</div>
                      <div className="text-sm text-gray-600">{promotion.description}</div>
                      {promotion.promoCode && (
                        <div className="text-xs text-gray-500 mt-1">
                          Código: <strong>{promotion.promoCode}</strong>
                        </div>
                      )}
                      {isExpired(promotion.endDate) && (
                        <span className="inline-block mt-1 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">
                          Expirada
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                        {getPromotionType(promotion.type)}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium">
                      {getDiscountDisplay(promotion)}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <div>{formatDate(promotion.startDate)}</div>
                      <div className="text-gray-500">até {formatDate(promotion.endDate)}</div>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(promotion.isActive)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-2">
                        <Link
                          to={`/admin/promocoes/editar/${promotion._id}`}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Editar
                        </Link>
                        <button
                          onClick={() =>
                            togglePromotionStatus(
                              promotion._id,
                              promotion.isActive
                            )
                          }
                          className={`text-sm ${
                            promotion.isActive
                              ? 'text-yellow-600 hover:text-yellow-800'
                              : 'text-green-600 hover:text-green-800'
                          }`}
                        >
                          {promotion.isActive ? 'Desativar' : 'Ativar'}
                        </button>
                        <button
                          onClick={() => deletePromotion(promotion._id)}
                          className="text-red-600 hover:text-red-800 text-sm"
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

export default AdminPromocoes;