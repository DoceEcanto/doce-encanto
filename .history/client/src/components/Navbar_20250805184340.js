// client/src/components/Navbar.js

import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-pink-500">
          🍩 Doce Encanto
        </Link>
        
        <div className="space-x-6">
          <Link to="/" className="text-gray-700 hover:text-pink-500 transition">Home</Link>
          <Link to="/cardapio" className="text-gray-700 hover:text-pink-500 transition">Cardápio</Link>
          <Link to="/encomendas" className="text-gray-700 hover:text-pink-500 transition">Encomendas</Link>
          <Link to="/depoimentos" className="text-gray-700 hover:text-pink-500 transition">Depoimentos</Link>
          <Link to="/contato" className="text-gray-700 hover:text-pink-500 transition">Contato</Link>
        </div>

        <button className="bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600 transition">
          Pedido WhatsApp
        </button>
      </div>
    </nav>
  );
};

export default Navbar;