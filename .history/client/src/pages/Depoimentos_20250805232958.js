// client/src/pages/Depoimentos.js

import React, { useState, useEffect } from 'react';
import { testimonialAPI } from '../services/api';

const Depoimentos = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    comment: '',
    rating: 5
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApprovedTestimonials();
  }, []);

  const fetchApprovedTestimonials = async () => {
    try {
      const response = await testimonialAPI.getApprovedTestimonials();
      setTestimonials(response.data.testimonials);
      setLoading(false);
    } catch (err) {
      console.error('Erro ao buscar depoimentos:', err);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRatingChange = (rating) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      // Validar campos obrigatórios
      if (!formData.customerName || !formData.customerEmail || !formData.comment) {
        throw new Error('Por favor, preencha todos os campos obrigatórios.');
      }

      await testimonialAPI.createTestimonial(formData);
      setSubmitted(true);
      
      // Resetar formulário
      setFormData({
        customerName: '',
        customerEmail: '',
        comment: '',
        rating: 5
      });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Erro ao enviar depoimento. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const renderStars = (rating) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <span 
            key={star} 
            className={`text-xl ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-8 text-center">Depoimentos de Clientes</h1>
      <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
        Veja o que nossos clientes estão dizendo sobre nossos doces e atendimento. 
        Quer compartilhar sua experiência? Deixe seu depoimento abaixo!
      </p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Lista de Depoimentos Aprovados */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">O que nossos clientes dizem</h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="text-primary">Carregando depoimentos...</div>
            </div>
          ) : testimonials.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              Nenhum depoimento aprovado ainda. Seja o primeiro a deixar seu depoimento!
            </div>
          ) : (
            <div className="space-y-6">
              {testimonials.map((testimonial) => (
                <div key={testimonial._id} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center text-primary font-bold">
                      {testimonial.customerName.charAt(0).toUpperCase()}
                    </div>
                    <div className="ml-4">
                      <h3 className="font-bold text-gray-800">{testimonial.customerName}</h3>
                      <div className="flex items-center text-sm text-gray-600">
                        {renderStars(testimonial.rating)}
                        <span className="ml-2">{formatDate(testimonial.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700">{testimonial.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Formulário de Depoimento */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Deixe seu depoimento</h2>
          
          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-green-800 mb-2">Depoimento Enviado!</h3>
              <p className="text-green-700">
                Obrigado por compartilhar sua experiência! Seu depoimento será publicado 
                após aprovação da nossa equipe.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 bg-primary text-white px-4 py-2 rounded hover:bg-opacity-90 transition"
              >
                Enviar Outro Depoimento
              </button>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-lg shadow-md">
              {error && (
                <div className="bg-red-50 text-red-700 p-3 rounded mb-4">
                  {error}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Seu Nome *</label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2">Seu Email *</label>
                  <input
                    type="email"
                    name="customerEmail"
                    value={formData.customerEmail}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2">Sua Avaliação *</label>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleRatingChange(star)}
                        className={`text-2xl ${star <= formData.rating ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition`}
                      >
                        ★
                      </button>
                    ))}
                    <span className="ml-2 text-gray-600">({formData.rating} estrelas)</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2">Seu Depoimento *</label>
                  <textarea
                    name="comment"
                    value={formData.comment}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Conte sua experiência com nossos doces e atendimento..."
                    required
                  ></textarea>
                  <div className="text-sm text-gray-500 mt-1">
                    Máximo 500 caracteres
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-primary text-white py-3 rounded-full hover:bg-opacity-90 transition disabled:opacity-50"
                >
                  {submitting ? 'Enviando...' : 'Enviar Depoimento'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Depoimentos;