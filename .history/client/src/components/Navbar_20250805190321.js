// client/src/components/Navbar.js

import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Navbar = () => {
  const { getTotalItems } = useCart();

  return (
    <nav className="bg-white shadow-md py-4 sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Ícone da empresa - clique para ir ao admin */}
        <Link to="/admin/login" className="text-3xl">
          🍩
        </Link>
        
        <div className="flex-1 text-center">
          <Link to="/" className="text-2xl font-bold text-pink-500">
            Doce Encanto
          </Link>
        </div>
        
        <div className="space-x-6">
          <Link to="/" className="text-gray-700 hover:text-pink-500 transition">Home</Link>
          <Link to="/cardapio" className="text-gray-700 hover:text-pink-500 transition">Cardápio</Link>
          <Link to="/encomendas" className="text-gray-700 hover:text-pink-500 transition">Encomendas</Link>
          <Link to="/depoimentos" className="text-gray-700 hover:text-pink-500 transition">Depoimentos</Link>
          <Link to="/contato" className="text-gray-700 hover:text-pink-500 transition">Contato</Link>
        </div>

        <div className="flex items-center space-x-4">
          <Link to="/carrinho" className="relative">
            <span className="text-2xl">🛒</span>
            {getTotalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {getTotalItems()}
              </span>
            )}
          </Link>
          
          <button className="bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600 transition">
            Pedido WhatsApp
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;