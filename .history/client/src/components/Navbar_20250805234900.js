// client/src/components/Navbar.js

import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useConfig } from '../contexts/ConfigContext';

const Navbar = () => {
  const { getTotalItems } = useCart();
  const { config } = useConfig();

  const openWhatsApp = () => {
    if (config && config.whatsapp) {
      const message = encodeURIComponent(config.whatsappMessage || 'Olá! Gostaria de fazer um pedido.');
      const url = `https://wa.me/${config.whatsapp}?text=${message}`;
      window.open(url, '_blank');
    }
  };

  // Função para abrir admin em nova aba sem dados preenchidos
  const openAdmin = (e) => {
    e.preventDefault();
    // Abrir em nova aba sem passar dados
    window.open('/admin/login', '_blank', 'noopener,noreferrer');
  };

  return (
    <nav className="bg-white shadow-md py-4 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo/Ícone da Empresa - Agora leva para admin (seguro) */}
          <div className="flex items-center">
            <a 
              href="/admin/login" 
              onClick={openAdmin}
              className="flex items-center cursor-pointer"
              title="Área Administrativa"
            >
              {config?.logo ? (
                <img src={config.logo} alt={config.storeName} className="h-12 object-contain" />
              ) : (
                <span className="text-3xl">🍩</span>
              )}
            </a>
          </div>
          
          {/* Nome da Loja - Centralizado em telas maiores */}
          <div className="flex-1 hidden md:flex justify-center">
            <Link to="/" className="text-2xl font-bold text-primary hover:text-opacity-80 transition">
              {config?.storeName || 'Doce Encanto'}
            </Link>
          </div>
          
          {/* Menu de Navegação - Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary transition font-medium">Home</Link>
            <Link to="/cardapio" className="text-gray-700 hover:text-primary transition font-medium">Cardápio</Link>
            <Link to="/encomendas" className="text-gray-700 hover:text-primary transition font-medium">Encomendas</Link>
            <Link to="/depoimentos" className="text-gray-700 hover:text-primary transition font-medium">Depoimentos</Link>
            <Link to="/contato" className="text-gray-700 hover:text-primary transition font-medium">Contato</Link>
          </div>

          {/* Itens da Direita - Carrinho e Botão WhatsApp */}
          <div className="flex items-center space-x-6">
            <Link to="/carrinho" className="relative flex items-center">
              <span className="text-2xl">🛒</span>
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </Link>
            
            {config?.enableWhatsAppButton && config?.whatsapp && (
              <button 
                onClick={openWhatsApp}
                className="hidden md:flex bg-primary text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition items-center font-medium"
              >
                <span className="mr-2">💬</span>
                Pedido WhatsApp
              </button>
            )}
          </div>
        </div>
        
        {/* Menu Mobile - Aparece em telas menores */}
        <div className="md:hidden mt-4">
          <div className="flex justify-center mb-3">
            <Link to="/" className="text-xl font-bold text-primary">
              {config?.storeName || 'Doce Encanto'}
            </Link>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/" className="text-gray-700 hover:text-primary transition">Home</Link>
            <Link to="/cardapio" className="text-gray-700 hover:text-primary transition">Cardápio</Link>
            <Link to="/encomendas" className="text-gray-700 hover:text-primary transition">Encomendas</Link>
            <Link to="/depoimentos" className="text-gray-700 hover:text-primary transition">Depoimentos</Link>
            <Link to="/contato" className="text-gray-700 hover:text-primary transition">Contato</Link>
          </div>
          
          {config?.enableWhatsAppButton && config?.whatsapp && (
            <div className="flex justify-center mt-3">
              <button 
                onClick={openWhatsApp}
                className="flex bg-primary text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition items-center"
              >
                <span className="mr-2">💬</span>
                WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;