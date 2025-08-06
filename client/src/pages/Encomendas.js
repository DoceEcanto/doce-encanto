// client/src/pages/Encomendas.js

import React, { useState } from 'react';
import { customOrderAPI } from '../services/api';

const Encomendas = () => {
  const [formData, setFormData] = useState({
    customer: {
      name: '',
      email: '',
      phone: '',
      address: ''
    },
    eventType: '',
    eventDate: '',
    guests: '',
    description: '',
    budget: '',
    flavors: [],
    decorations: [],
    delivery: false,
    deliveryAddress: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      customer: {
        ...prev.customer,
        [name]: value
      }
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFlavorsChange = (e) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      flavors: checked 
        ? [...prev.flavors, value]
        : prev.flavors.filter(flavor => flavor !== value)
    }));
  };

  const handleDecorationsChange = (e) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      decorations: checked 
        ? [...prev.decorations, value]
        : prev.decorations.filter(decoration => decoration !== value)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Validar campos obrigatórios
      if (!formData.customer.name || !formData.customer.email || 
          !formData.customer.phone || !formData.customer.address ||
          !formData.eventType || !formData.eventDate || 
          !formData.guests || !formData.description || !formData.budget) {
        throw new Error('Por favor, preencha todos os campos obrigatórios.');
      }

      // Converter valores numéricos
      const orderData = {
        ...formData,
        guests: parseInt(formData.guests),
        budget: parseFloat(formData.budget),
        eventDate: new Date(formData.eventDate)
      };

      await customOrderAPI.createOrder(orderData);
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Erro ao enviar encomenda. Tente novamente.');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-3xl font-bold text-primary mb-4">Encomenda Recebida!</h1>
          <p className="text-gray-700 mb-6">
            Obrigado por enviar sua encomenda! Em breve entraremos em contato para 
            confirmar os detalhes e enviar o orçamento.
          </p>
          <div className="bg-gray-50 p-4 rounded mb-6">
            <p className="text-sm text-gray-600">
              Um email de confirmação foi enviado para <strong>{formData.customer.email}</strong>
            </p>
          </div>
          <button 
            onClick={() => {
              setSubmitted(false);
              setFormData({
                customer: { name: '', email: '', phone: '', address: '' },
                eventType: '',
                eventDate: '',
                guests: '',
                description: '',
                budget: '',
                flavors: [],
                decorations: [],
                delivery: false,
                deliveryAddress: ''
              });
            }}
            className="bg-primary text-white px-6 py-3 rounded-full hover:bg-opacity-90 transition"
          >
            Fazer Outra Encomenda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-8 text-center">Faça sua Encomenda</h1>
      <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
        Planejando um evento especial? Conte conosco para criar doces personalizados 
        que vão encantar seus convidados. Preencha o formulário abaixo e entraremos 
        em contato em até 24 horas.
      </p>
      
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        {error && (
          <div className="bg-red-50 text-red-700 p-4 border-b">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="p-6">
          {/* Informações do Cliente */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b">Informações do Cliente</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Nome Completo *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.customer.name}
                  onChange={handleCustomerChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.customer.email}
                  onChange={handleCustomerChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Telefone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.customer.phone}
                  onChange={handleCustomerChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Endereço Completo *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.customer.address}
                  onChange={handleCustomerChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
          </div>
          
          {/* Detalhes do Evento */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b">Detalhes do Evento</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 mb-2">Tipo de Evento *</label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Selecione o tipo de evento</option>
                  <option value="aniversario">Aniversário</option>
                  <option value="casamento">Casamento</option>
                  <option value="festa-infantil">Festa Infantil</option>
                  <option value="corporativo">Evento Corporativo</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Data do Evento *</label>
                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Número de Convidados *</label>
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  min="1"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Orçamento Estimado (R$) *</label>
                <input
                  type="number"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  min="1"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">Descrição do Evento *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Descreva seu evento, tipo de celebração, tema, cores, preferências..."
                required
              ></textarea>
            </div>
          </div>
          
          {/* Preferências */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b">Preferências</h2>
            
            <div className="mb-6">
              <label className="block text-gray-700 mb-3">Sabores Preferidos</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Chocolate', 'Baunilha', 'Morango', 'Limão', 'Coco', 'Doce de Leite', 'Nutella', 'Red Velvet'].map(flavor => (
                  <div key={flavor} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`flavor-${flavor}`}
                      value={flavor}
                      checked={formData.flavors.includes(flavor)}
                      onChange={handleFlavorsChange}
                      className="mr-2"
                    />
                    <label htmlFor={`flavor-${flavor}`} className="text-gray-700">{flavor}</label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 mb-3">Decorações Especiais</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Personalizada', 'Tema Infantil', 'Romântica', 'Elegante', 'Colorida', 'Minimalista', 'Vintage', 'Moderna'].map(decoration => (
                  <div key={decoration} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`decoration-${decoration}`}
                      value={decoration}
                      checked={formData.decorations.includes(decoration)}
                      onChange={handleDecorationsChange}
                      className="mr-2"
                    />
                    <label htmlFor={`decoration-${decoration}`} className="text-gray-700">{decoration}</label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                name="delivery"
                checked={formData.delivery}
                onChange={handleChange}
                id="delivery"
                className="mr-2"
              />
              <label htmlFor="delivery" className="text-gray-700">
                Preciso de entrega no local do evento
              </label>
            </div>
            
            {formData.delivery && (
              <div className="mt-4">
                <label className="block text-gray-700 mb-2">Endereço de Entrega</label>
                <input
                  type="text"
                  name="deliveryAddress"
                  value={formData.deliveryAddress}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Endereço completo do local do evento"
                />
              </div>
            )}
          </div>
          
          {/* Botão de Envio */}
          <div className="text-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-primary text-white px-8 py-3 rounded-full text-lg hover:bg-opacity-90 transition disabled:opacity-50"
            >
              {loading ? 'Enviando...' : 'Enviar Encomenda'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Encomendas;