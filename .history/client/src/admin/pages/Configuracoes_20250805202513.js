// client/src/admin/pages/Configuracoes.js

import React, { useState, useEffect } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import { useAuth } from '../contexts/AuthContext';
import uploadService from '../../services/uploadService';  // ← Import uploadService

const Configuracoes = () => {
  const { config, updateConfig } = useConfig();
  // eslint-disable-next-line no-unused-vars
  const { user } = useAuth();

  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // ← Novos estados para upload de logo
  const [logoFile, setLogoFile] = useState(null);
  const [logoUploading, setLogoUploading] = useState(false);

  useEffect(() => {
    if (config) {
      setFormData(config);
    }
  }, [config]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // ← Função para capturar o arquivo e gerar preview
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({ ...prev, logo: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // ← Função para enviar o logo ao servidor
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

            {/* Campo de logo atualizado */}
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
                  <img
                    src={formData.logo}
                    alt="Logo Preview"
                    className="h-12 object-contain"
                  />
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
                    value={formData.primaryColor || '#f472b6'}
                    onChange={handleChange}
                    name="primaryColor"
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
                    value={formData.secondaryColor || '#fbcfe8'}
                    onChange={handleChange}
                    name="secondaryColor"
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
                    value={formData.backgroundColor || '#fffaf0'}
                    onChange={handleChange}
                    name="backgroundColor"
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

          {/* WhatsApp */}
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