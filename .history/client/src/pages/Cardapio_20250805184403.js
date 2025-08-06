// client/src/pages/Cardapio.js

import React from 'react';

const Cardapio = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-pink-500 mb-8 text-center">Nosso Cardápio</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Produto de exemplo */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <img 
            src="https://via.placeholder.com/300x200" 
            alt="Bolo" 
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-gray-800">Bolo de Chocolate</h3>
            <p className="text-gray-600 mt-2">Bolo fofinho com cobertura de chocolate</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-lg font-bold text-pink-500">R$ 29,90</span>
              <button className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition">
                Adicionar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cardapio;