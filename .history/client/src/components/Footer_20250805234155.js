// client/src/components/Footer.js

import React from 'react';
// eslint-disable-next-line no-unused-vars
import { Link } from 'react-router-dom';
import { useConfig } from '../contexts/ConfigContext';

const Footer = () => {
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
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Informações da Loja */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-primary mb-4">
              {config?.storeName || 'Doce Encanto'}
            </h3>
            <p className="text-gray-600 mb-4">
              {config?.slogan || 'Seu cantinho de doces e encantos'}
            </p>
            <div className="flex space-x-4">
              {config?.instagram && (
                <button 
                  onClick={openInstagram}
                  className="text-gray-600 hover:text-primary transition"
                  aria-label="Instagram"
                >
                  <span className="text-2xl">📷</span>
                </button>
              )}
              {config?.facebook && (
                <button 
                  onClick={openFacebook}
                  className="text-gray-600 hover:text-primary transition"
                  aria-label="Facebook"
                >
                  <span className="text-2xl">👍</span>
                </button>
              )}
              {config?.whatsapp && (
                <button 
                  onClick={openWhatsApp}
                  className="text-gray-600 hover:text-primary transition"
                  aria-label="WhatsApp"
                >
                  <span className="text-2xl">💬</span>
                </button>
              )}
            </div>
          </div>
          
          {/* Endereço */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">📍 Endereço</h4>
            <p className="text-gray-600">
              {config?.address || 'Rua Itaiópolis, 77, Bairro Petrópolis'}
            </p>
          </div>
          
          {/* Contato */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">📞 Contato</h4>
            <div className="space-y-2">
              {config?.phone && (
                <p className="text-gray-600 flex items-center">
                  <span className="mr-2">📱</span>
                  {config.phone}
                </p>
              )}
              {config?.email && (
                <p className="text-gray-600 flex items-center">
                  <span className="mr-2">✉️</span>
                  {config.email}
                </p>
              )}
              {config?.whatsapp && (
                <button 
                  onClick={openWhatsApp}
                  className="text-primary hover:text-opacity-80 flex items-center text-sm mt-2"
                >
                  <span className="mr-2">💬</span>
                  Fale Conosco pelo WhatsApp
                </button>
              )}
            </div>
          </div>
          
          {/* Horário de Funcionamento */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">⏰ Horário de Funcionamento</h4>
            <p className="text-gray-600 whitespace-pre-line">
              {config?.businessHours || 'Segunda a Sexta: 8h às 18h\nSábado: 8h às 14h'}
            </p>
            
            {config?.whatsapp && (
              <button 
                onClick={openWhatsApp}
                className="mt-4 bg-primary text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition flex items-center text-sm"
              >
                <span className="mr-2">💬</span>
                Encomende pelo WhatsApp
              </button>
            )}
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-200 mt-10 pt-6 text-center">
          <p className="text-gray-600">
            © {new Date().getFullYear()} {config?.storeName || 'Doce Encanto'}. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Desenvolvido com ❤️ para sua doceria
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;