// client/src/components/Navbar.js

import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useConfig } from '../contexts/ConfigContext';

const Navbar = () => {
  const { getTotalItems } = useCart();
  const { config } = useConfig();

  // Função para abrir WhatsApp
  const openWhatsApp = () => {
    if (config && config.whatsapp) {
      const message = encodeURIComponent(config.whatsappMessage || 'Olá! Gostaria de fazer um pedido.');
      const url = `https://wa.me/${config.whatsapp}?text=${message}`;
      window.open(url, '_blank');
    }
  };

  return (
    <>
      <nav className="bg-white shadow-md py-4 sticky top-0 z-50">
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo personalizado ou padrão */}
          <Link to="/admin/login" className="text-3xl">
            {config?.logo ? (
              <img src={config.logo} alt={config.storeName} className="h-10" />
            ) : (
              <span>🍩</span>
            )}
          </Link>
          
          <div className="flex-1 text-center">
            <Link to="/" className="text-2xl font-bold text-primary">
              {config?.storeName || 'Doce Encanto'}
            </Link>
          </div>
          
          <div className="space-x-6 hidden md:block">
            <Link to="/" className="text-gray-700 hover:text-primary transition">Home</Link>
            <Link to="/cardapio" className="text-gray-700 hover:text-primary transition">Cardápio</Link>
            <Link to="/encomendas" className="text-gray-700 hover:text-primary transition">Encomendas</Link>
            <Link to="/depoimentos" className="text-gray-700 hover:text-primary transition">Depoimentos</Link>
            <Link to="/contato" className="text-gray-700 hover:text-primary transition">Contato</Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/carrinho" className="relative">
              <span className="text-2xl">🛒</span>
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </Link>
            
            {config?.enableWhatsAppButton && (
              <button 
                onClick={openWhatsApp}
                className="bg-primary text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition"
              >
                Pedido WhatsApp
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Botão WhatsApp flutuante */}
      {config?.enableWhatsAppButton && config?.whatsapp && (
        <button
          onClick={openWhatsApp}
          className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition z-50"
          style={{ fontSize: '24px' }}
        >
          💬
        </button>
      )}
    </>
  );
};

export default Navbar;