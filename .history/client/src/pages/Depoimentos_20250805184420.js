// client/src/pages/Depoimentos.js

import React from 'react';

const Depoimentos = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-pink-500 mb-8 text-center">Depoimentos</h1>
      
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Depoimento de exemplo */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center text-pink-700 font-bold">
              M
            </div>
            <div className="ml-4">
              <h3 className="font-bold text-gray-800">Maria Silva</h3>
              <p className="text-gray-600 text-sm">Cliente desde 2023</p>
            </div>
          </div>
          <p className="text-gray-700">
            "Os bolos da Doce Encanto são simplesmente maravilhosos! Sempre encomendo para 
            festas e todo mundo ama. Atendimento impecável!"
          </p>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto mt-12 bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-pink-500 mb-6">Deixe seu depoimento</h2>
        <form className="space-y-4">
          <input 
            type="text" 
            placeholder="Seu nome"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <textarea 
            rows="3"
            placeholder="Seu depoimento"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
          ></textarea>
          <button 
            type="submit"
            className="bg-pink-500 text-white px-6 py-2 rounded hover:bg-pink-600 transition"
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Depoimentos;