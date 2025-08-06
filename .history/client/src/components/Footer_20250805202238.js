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

  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Informações da loja */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              {config?.storeName || 'Doce Encanto'}
            </h3>
            <p className="text-gray-600 mb-4">
              {config?.slogan || 'Seu cantinho de doces e encantos'}
            </p>
            <p className="text-gray-600">
              {config?.address || 'Rua das Flores, 123 - Centro, Lages - SC'}
            </p>
          </div>
          
          {/* Contatos */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">Contato</h3>
            <p className="text-gray-600 mb-2">
              📞 {config?.phone || '(49) 99999-9999'}
            </p>
            <p className="text-gray-600 mb-2">
              ✉️ {config?.email || 'contato@doceencanto.com'}
            </p>
            <div className="flex space-x-4 mt-4">
              {config?.instagram && (
                <a 
                  href={`https://instagram.com/${config.instagram}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-opacity-80"
                >
                  📷 Instagram
                </a>
              )}
              {config?.facebook && (
                <a 
                  href={`https://facebook.com/${config.facebook}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-opacity-80"
                >
                  👍 Facebook
                </a>
              )}
            </div>
          </div>
          
          {/* Horário */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">Horário de Funcionamento</h3>
            <p className="text-gray-600 whitespace-pre-line">
              {config?.businessHours || 'Segunda a Sexta: 8h às 18h\nSábado: 8h às 14h'}
            </p>
            <button 
              onClick={openWhatsApp}
              className="mt-4 bg-primary text-white px-4 py-2 rounded hover:bg-opacity-90 transition"
            >
              Fale Conosco
            </button>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-gray-600">
          <p>© {new Date().getFullYear()} {config?.storeName || 'Doce Encanto'}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;