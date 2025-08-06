// client/src/admin/pages/Depoimentos.js

import React, { useState, useEffect, useCallback } from 'react';
import { testimonialAPI } from '../../services/api';

const AdminDepoimentos = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const fetchTestimonials = useCallback(async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await testimonialAPI.getAllTestimonials(params);
      setTestimonials(response.data.testimonials);
      setLoading(false);
    } catch (err) {
      console.error('Erro ao buscar depoimentos:', err);
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  const updateTestimonialStatus = async (testimonialId, status, internalNotes = '') => {
    try {
      const response = await testimonialAPI.updateTestimonialStatus(testimonialId, {
        status,
        internalNotes
      });
      
      // Atualizar lista local
      setTestimonials(prev => prev.map(testimonial => 
        testimonial._id === testimonialId ? response.data.testimonial : testimonial
      ));
      
      alert(`Depoimento ${status === 'approved' ? 'aprovado' : 'rejeitado'} com sucesso!`);
    } catch (err) {
      alert('Erro ao atualizar status do depoimento');
    }
  };

  const deleteTestimonial = async (testimonialId) => {
    if (window.confirm('Tem certeza que deseja deletar este depoimento?')) {
      try {
        await testimonialAPI.deleteTestimonial(testimonialId);
        fetchTestimonials(); // Recarregar lista
        alert('Depoimento deletado com sucesso!');
      } catch (err) {
        alert('Erro ao deletar depoimento');
      }
    }
  };

  const getStatusName = (status) => {
    const statuses = {
      'pending': 'Pendente',
      'approved': 'Aprovado',
      'rejected': 'Rejeitado'
    };
    return statuses[status] || status;
  };

  const getStatusColor = (status) => {
    const colors = {
      'pending': 'bg-yellow-100 text-yellow-800',
      'approved': 'bg-green-100 text-green-800',
      'rejected': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const renderStars = (rating) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <span 
            key={star} 
            className={`text-lg ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const filteredTestimonials = testimonials.filter(testimonial => {
    if (!search) return true;
    const searchTerm = search.toLowerCase();
    return (
      testimonial.customerName.toLowerCase().includes(searchTerm) ||
      testimonial.customerEmail.toLowerCase().includes(searchTerm) ||
      testimonial.comment.toLowerCase().includes(searchTerm)
    );
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-primary">Carregando depoimentos...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Gerenciar Depoimentos</h1>
        <div className="text-sm text-gray-600">
          Total: {testimonials.length} depoimentos
        </div>
      </div>
      
      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-full text-sm ${filter === 'all' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-3 py-1 rounded-full text-sm ${filter === 'pending' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' : 'bg-gray-200 text-gray-700'}`}
            >
              Pendentes
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`px-3 py-1 rounded-full text-sm ${filter === 'approved' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-gray-200 text-gray-700'}`}
            >
              Aprovados
            </button>
            <button
              onClick={() => setFilter('rejected')}
              className={`px-3 py-1 rounded-full text-sm ${filter === 'rejected' ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-gray-200 text-gray-700'}`}
            >
              Rejeitados
            </button>
          </div>
          
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar depoimentos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </div>
        </div>
      </div>
      
      {/* Lista de Depoimentos */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {filteredTestimonials.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Nenhum depoimento encontrado
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4">Cliente</th>
                  <th className="text-left py-3 px-4">Depoimento</th>
                  <th className="text-left py-3 px-4">Avaliação</th>
                  <th className="text-left py-3 px-4">Data</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredTestimonials.map((testimonial) => (
                  <tr key={testimonial._id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium">{testimonial.customerName}</div>
                        <div className="text-sm text-gray-600">{testimonial.customerEmail}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 max-w-xs">
                      <div className="text-gray-700 truncate" title={testimonial.comment}>
                        {testimonial.comment}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {renderStars(testimonial.rating)}
                    </td>
                    <td className="py-3 px-4">
                      {formatDate(testimonial.createdAt)}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(testimonial.status)}`}>
                        {getStatusName(testimonial.status)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-2">
                        {testimonial.status === 'pending' && (
                          <>
                            <button
                              onClick={() => updateTestimonialStatus(testimonial._id, 'approved')}
                              className="text-green-600 hover:text-green-800 text-sm"
                            >
                              Aprovar
                            </button>
                            <button
                              onClick={() => updateTestimonialStatus(testimonial._id, 'rejected')}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Rejeitar
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => deleteTestimonial(testimonial._id)}
                          className="text-gray-600 hover:text-gray-800 text-sm"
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

export default AdminDepoimentos;