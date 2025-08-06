// client/src/components/Footer.js

import React from 'react';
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
    <footer className="bg-gradient-to-r from-pink-50 to-rose-50 border-t border-pink-100 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Informações da Loja */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              {config?.logo ? (
                <img src={config.logo} alt={config.storeName} className="h-10 object-contain mr-3" />
              ) : (
                <span className="text-2xl mr-3">🍩</span>
              )}
              <h3 className="text-xl font-bold text-primary">
                {config?.storeName || 'Doce Encanto'}
              </h3>
            </div>
            <p className="text-gray-600 mb-4 text-sm">
              {config?.slogan || 'Seu cantinho de doces e encantos'}
            </p>
            
            <div className="flex space-x-3 mb-6">
              {config?.instagram && (
                <button 
                  onClick={openInstagram}
                  className="w-10 h-10 bg-pink-500 text-white rounded-full flex items-center justify-center hover:bg-pink-600 transition"
                  aria-label="Instagram"
                >
                  📷
                </button>
              )}
              {config?.facebook && (
                <button 
                  onClick={openFacebook}
                  className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition"
                  aria-label="Facebook"
                >
                  👍
                </button>
              )}
              {config?.whatsapp && (
                <button 
                  onClick={openWhatsApp}
                  className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition"
                  aria-label="WhatsApp"
                >
                  💬
                </button>
              )}
            </div>
          </div>
          
          {/* Links Rápidos */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">🔗 Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 hover:text-primary transition flex items-center">
                  <span className="mr-2">🏠</span>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/cardapio" className="text-gray-600 hover:text-primary transition flex items-center">
                  <span className="mr-2">🍰</span>
                  Cardápio
                </Link>
              </li>
              <li>
                <Link to="/encomendas" className="text-gray-600 hover:text-primary transition flex items-center">
                  <span className="mr-2">🎂</span>
                  Encomendas
                </Link>
              </li>
              <li>
                <Link to="/depoimentos" className="text-gray-600 hover:text-primary transition flex items-center">
                  <span className="mr-2">⭐</span>
                  Depoimentos
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-gray-600 hover:text-primary transition flex items-center">
                  <span className="mr-2">📱</span>
                  Contato
                </Link>
              </li>
              <li>
                <Link to="/carrinho" className="text-gray-600 hover:text-primary transition flex items-center">
                  <span className="mr-2">🛒</span>
                  Carrinho
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contato */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">📞 Contato</h4>
            <div className="space-y-3">
              {config?.address && (
                <div className="flex items-start">
                  <span className="text-primary mr-2 mt-1">📍</span>
                  <p className="text-gray-600 text-sm">{config.address}</p>
                </div>
              )}
              {config?.phone && (
                <div className="flex items-center">
                  <span className="text-primary mr-2">📱</span>
                  <p className="text-gray-600">{config.phone}</p>
                </div>
              )}
              {config?.email && (
                <div className="flex items-center">
                  <span className="text-primary mr-2">✉️</span>
                  <a href={`mailto:${config.email}`} className="text-gray-600 hover:text-primary transition">
                    {config.email}
                  </a>
                </div>
              )}
            </div>
            
            {config?.whatsapp && (
              <button 
                onClick={openWhatsApp}
                className="mt-4 bg-primary text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition flex items-center text-sm w-full justify-center"
              >
                <span className="mr-2">💬</span>
                Fale Conosco
              </button>
            )}
          </div>
          
          {/* Informações */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">⏰ Horário</h4>
            <p className="text-gray-600 whitespace-pre-line text-sm mb-6">
              {config?.businessHours || 'Segunda a Sexta: 8h às 18h\nSábado: 8h às 14h'}
            </p>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h5 className="font-semibold text-gray-800 mb-2">💳 Formas de Pagamento</h5>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">PIX</span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">Cartão</span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">Dinheiro</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-pink-100 mt-10 pt-6 text-center">
          <p className="text-gray-600">
            © {new Date().getFullYear()} {config?.storeName || 'Doce Encanto'}. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Feito com 🍩 e ❤️ para sua doceria
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;