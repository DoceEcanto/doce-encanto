// client/src/pages/Encomendas.js

import React from 'react';

const Encomendas = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-pink-500 mb-8 text-center">Faça sua Encomenda</h1>
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <form className="space-y-6">
          <div>
            <label className="block text-gray-700 mb-2">Nome</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="Seu nome completo"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Telefone</label>
            <input 
              type="tel" 
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="(XX) XXXXX-XXXX"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Tipo de Encomenda</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500">
              <option>Aniversário</option>
              <option>Casamento</option>
              <option>Festa Infantil</option>
              <option>Outro</option>
            </select>
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Descrição</label>
            <textarea 
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
              placeholder="Descreva sua encomenda..."
            ></textarea>
          </div>
          
          <button 
            type="submit"
            className="w-full bg-pink-500 text-white py-3 rounded-full hover:bg-pink-600 transition"
          >
            Enviar Encomenda
          </button>
        </form>
      </div>
    </div>
  );
};

export default Encomendas;