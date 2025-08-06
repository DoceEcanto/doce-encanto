// client/src/admin/pages/Configuracoes.js

import React, { useState, useEffect } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import uploadService from '../../services/uploadService';

const Configuracoes = () => {
  const { config, updateConfig } = useConfig();

  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [logoUploading, setLogoUploading] = useState(false);

  useEffect(() => {
    if (config) {
      setFormData(config);
    }
  }, [config]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Lidar com campos aninhados (ex: paymentMethods.pix.key)
    if (name.includes('.')) {
      const keys = name.split('.');
      setFormData(prev => {
        const newData = { ...prev };
        let current = newData;

        for (let i = 0; i < keys.length - 1; i++) {
          if (!current[keys[i]]) current[keys[i]] = {};
          current = current[keys[i]];
        }

        current[keys[keys.length - 1]] = type === 'checkbox' ? checked : value;
        return newData;
      });
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLogoFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setFormData(prev => ({ ...prev, logo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleLogoUpload = async () => {
    if (!logoFile) return;
    setLogoUploading(true);

    try {
      const token = localStorage.getItem('adminToken');
      const result = await uploadService.uploadImage(logoFile, token);
      setFormData(prev => ({ ...prev, logo: result.url }));
    } catch (err) {
      setMessage('Erro ao fazer upload do logo: ' + err.message);
    } finally {
      setLogoUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const token = localStorage.getItem('adminToken');
    const result = await updateConfig(formData, token);

    if (result.success) {
      setMessage('Configurações salvas com sucesso!');
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage(result.message);
    }

    setLoading(false);
  };

  if (!config) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-pink-500">Carregando configurações...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Configurações da Loja</h1>

      {message && (
        <div
          className={`p-3 rounded mb-6 ${
            message.includes('sucesso')
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {message}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informações Básicas */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Informações Básicas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Nome da Loja</label>
                <input
                  type="text"
                  name="storeName"
                  value={formData.storeName || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Slogan</label>
                <input
                  type="text"
                  name="slogan"
                  value={formData.slogan || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>
            {/* Logo */}
            <div className="mt-4">
              <label className="block text-gray-700 mb-2">Logo</label>
              <div className="flex items-center space-x-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="flex-1"
                />
                {logoFile && (
                  <button
                    type="button"
                    onClick={handleLogoUpload}
                    disabled={logoUploading}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
                  >
                    {logoUploading ? 'Enviando...' : 'Upload Logo'}
                  </button>
                )}
              </div>
              {formData.logo && (
                <div className="mt-2">
                  <img src={formData.logo} alt="Logo Preview" className="h-12 object-contain" />
                </div>
              )}
            </div>
          </div>

          {/* Cores Personalizadas */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Cores Personalizadas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Cor Primária</label>
                <div className="flex items-center">
                  <input
                    type="color"
                    name="primaryColor"
                    value={formData.primaryColor || '#f472b6'}
                    onChange={handleChange}
                    className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    name="primaryColor"
                    value={formData.primaryColor || '#f472b6'}
                    onChange={handleChange}
                    className="ml-2 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Cor Secundária</label>
                <div className="flex items-center">
                  <input
                    type="color"
                    name="secondaryColor"
                    value={formData.secondaryColor || '#fbcfe8'}
                    onChange={handleChange}
                    className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    name="secondaryColor"
                    value={formData.secondaryColor || '#fbcfe8'}
                    onChange={handleChange}
                    className="ml-2 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Cor de Fundo</label>
                <div className="flex items-center">
                  <input
                    type="color"
                    name="backgroundColor"
                    value={formData.backgroundColor || '#fffaf0'}
                    onChange={handleChange}
                    className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    name="backgroundColor"
                    value={formData.backgroundColor || '#fffaf0'}
                    onChange={handleChange}
                    className="ml-2 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Contatos */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Contatos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Telefone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-gray-700 mb-2">Endereço</label>
              <input
                type="text"
                name="address"
                value={formData.address || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
          </div>

          {/* Redes Sociais */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Redes Sociais</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Instagram</label>
                <input
                  type="text"
                  name="instagram"
                  value={formData.instagram || ''}
                  onChange={handleChange}
                  placeholder="nome_usuario"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Facebook</label>
                <input
                  type="text"
                  name="facebook"
                  value={formData.facebook || ''}
                  onChange={handleChange}
                  placeholder="nome_pagina"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>
          </div>

          {/* Métodos de Pagamento */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Métodos de Pagamento</h2>

            {/* PIX */}
            <div className="border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex items-center mb-3">
                <input
                  type="checkbox"
                  name="paymentMethods.pix.enabled"
                  checked={formData.paymentMethods?.pix?.enabled || false}
                  onChange={handleChange}
                  id="pixEnabled"
                  className="mr-2"
                />
                <label htmlFor="pixEnabled" className="font-bold text-gray-800">PIX</label>
              </div>
              {formData.paymentMethods?.pix?.enabled && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Chave PIX *</label>
                    <input
                      type="text"
                      name="paymentMethods.pix.key"
                      value={formData.paymentMethods.pix.key || ''}
                      onChange={handleChange}
                      placeholder="chave@pix.com.br"
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Nome do Recebedor</label>
                    <input
                      type="text"
                      name="paymentMethods.pix.name"
                      value={formData.paymentMethods.pix.name || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Cidade</label>
                    <input
                      type="text"
                      name="paymentMethods.pix.city"
                      value={formData.paymentMethods.pix.city || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Cartão de Crédito */}
            <div className="border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex items-center mb-3">
                <input
                  type="checkbox"
                  name="paymentMethods.card.enabled"
                  checked={formData.paymentMethods?.card?.enabled || false}
                  onChange={handleChange}
                  id="cardEnabled"
                  className="mr-2"
                />
                <label htmlFor="cardEnabled" className="font-bold text-gray-800">Cartão de Crédito</label>
              </div>
              {formData.paymentMethods?.card?.enabled && (
                <div className="ml-6 space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Provedor de Pagamento</label>
                    <select
                      name="paymentMethods.card.provider"
                      value={formData.paymentMethods.card.provider || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                    >
                      <option value="">Selecione um provedor</option>
                      <option value="pagseguro">PagSeguro</option>
                      <option value="mercadopago">Mercado Pago</option>
                      <option value="stripe">Stripe</option>
                      <option value="cielo">Cielo</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Chave Pública (Public Key)</label>
                    <input
                      type="text"
                      name="paymentMethods.card.publicKey"
                      value={formData.paymentMethods.card.publicKey || ''}
                      onChange={handleChange}
                      placeholder="pk_live_xxxxxxxxxxxxxxxx"
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Pedido via WhatsApp */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="paymentMethods.whatsapp.enabled"
                  checked={formData.paymentMethods?.whatsapp?.enabled || false}
                  onChange={handleChange}
                  id="whatsappEnabled"
                  className="mr-2"
                />
                <label htmlFor="whatsappEnabled" className="font-bold text-gray-800">Pedido via WhatsApp</label>
              </div>
            </div>
          </div>

          {/* WhatsApp de Contato */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">WhatsApp</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Número WhatsApp</label>
                <input
                  type="text"
                  name="whatsapp"
                  value={formData.whatsapp || ''}
                  onChange={handleChange}
                  placeholder="5549999999999"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Mensagem Padrão</label>
                <input
                  type="text"
                  name="whatsappMessage"
                  value={formData.whatsappMessage || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <input
                type="checkbox"
                name="enableWhatsAppButton"
                checked={formData.enableWhatsAppButton || false}
                onChange={handleChange}
                id="whatsappBtn"
                className="mr-2"
              />
              <label htmlFor="whatsappBtn" className="text-gray-700">
                Habilitar botão WhatsApp no site
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600 transition disabled:opacity-50"
          >
            {loading ? 'Salvando...' : 'Salvar Configurações'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Configuracoes;
