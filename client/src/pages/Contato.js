// client/src/pages/Contato.js

import React from 'react';
import { useConfig } from '../contexts/ConfigContext';

const Contato = () => {
  const { config } = useConfig();

  const openWhatsApp = () => {
    if (config && config.whatsapp) {
      const message = encodeURIComponent(config.whatsappMessage || 'Olá! Gostaria de informações.');
      const url = `https://wa.me/${config.whatsapp}?text=${message}`;
      window.open(url, '_blank');
    }
  };

  const openInstagram = () => {
    if (config && config.instagram) {
      window.open(`https://instagram.com/${config.instagram}`, '_blank');
    }
  };

  const openFacebook = () => {
    if (config && config.facebook) {
      window.open(`https://facebook.com/${config.facebook}`, '_blank');
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-8 text-center">Contato</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Informações de Contato */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Informações de Contato</h2>
          
          <div className="space-y-6">
            {/* Endereço */}
            <div className="flex items-start">
              <div className="text-2xl text-primary mr-4">📍</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Endereço</h3>
                <p className="text-gray-600">
                  {config?.address || 'Rua das Flores, 123 - Centro\nLages - SC'}
                </p>
              </div>
            </div>
            
            {/* Telefone */}
            <div className="flex items-start">
              <div className="text-2xl text-primary mr-4">📞</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Telefone</h3>
                <p className="text-gray-600">{config?.phone || '(49) 99999-9999'}</p>
                {config?.whatsapp && (
                  <button 
                    onClick={openWhatsApp}
                    className="text-primary hover:text-opacity-80 mt-1 flex items-center text-sm"
                  >
                    <span className="mr-1">💬</span>
                    WhatsApp
                  </button>
                )}
              </div>
            </div>
            
            {/* Email */}
            <div className="flex items-start">
              <div className="text-2xl text-primary mr-4">✉️</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Email</h3>
                <p className="text-gray-600">{config?.email || 'contato@doceencanto.com'}</p>
              </div>
            </div>
            
            {/* Horário de Funcionamento */}
            <div className="flex items-start">
              <div className="text-2xl text-primary mr-4">⏰</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Horário de Funcionamento</h3>
                <p className="text-gray-600 whitespace-pre-line">
                  {config?.businessHours || 'Segunda a Sexta: 8h às 18h\nSábado: 8h às 14h'}
                </p>
              </div>
            </div>
            
            {/* Redes Sociais */}
            <div className="flex items-start">
              <div className="text-2xl text-primary mr-4">📱</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-3">Redes Sociais</h3>
                <div className="flex flex-wrap gap-3">
                  {config?.instagram && (
                    <button 
                      onClick={openInstagram}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full hover:opacity-90 transition flex items-center"
                    >
                      <span className="mr-2">📷</span>
                      Instagram
                    </button>
                  )}
                  
                  {config?.facebook && (
                    <button 
                      onClick={openFacebook}
                      className="bg-blue-600 text-white px-4 py-2 rounded-full hover:opacity-90 transition flex items-center"
                    >
                      <span className="mr-2">👍</span>
                      Facebook
                    </button>
                  )}
                  
                  {config?.whatsapp && (
                    <button 
                      onClick={openWhatsApp}
                      className="bg-green-500 text-white px-4 py-2 rounded-full hover:opacity-90 transition flex items-center"
                    >
                      <span className="mr-2">💬</span>
                      WhatsApp
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Mapa e Formulário de Contato */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Localização</h2>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
            {config?.address ? (
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(config.address)}&output=embed`}
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Doce Encanto"
              ></iframe>
            ) : (
              <div className="h-64 bg-gray-200 flex items-center justify-center">
                <p className="text-gray-600">Mapa do Google Maps aparecerá aqui</p>
              </div>
            )}
          </div>
          
          {/* Formulário de Contato Rápido */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Envie uma mensagem</h3>
            <p className="text-gray-600 mb-4">
              Prefere enviar uma mensagem? Estamos aqui para ajudar!
            </p>
            
            <div className="space-y-3">
              <button 
                onClick={openWhatsApp}
                className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition flex items-center justify-center"
              >
                <span className="text-xl mr-2">💬</span>
                Enviar Mensagem pelo WhatsApp
              </button>
              
              {config?.email && (
                <a 
                  href={`mailto:${config.email}`}
                  className="block w-full bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition text-center"
                >
                  Enviar Email
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contato;