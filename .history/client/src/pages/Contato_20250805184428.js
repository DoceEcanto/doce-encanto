// client/src/pages/Contato.js

import React from 'react';

const Contato = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-pink-500 mb-8 text-center">Contato</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Informações */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Informações</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-gray-700">Endereço</h3>
              <p className="text-gray-600">Rua das Flores, 123 - Centro<br />Lages - SC</p>
            </div>
            
            <div>
              <h3 className="font-bold text-gray-700">Telefone</h3>
              <p className="text-gray-600">(49) 99999-9999</p>
            </div>
            
            <div>
              <h3 className="font-bold text-gray-700">Horário de Funcionamento</h3>
              <p className="text-gray-600">Segunda a Sexta: 8h às 18h<br />Sábado: 8h às 14h</p>
            </div>
            
            <div>
              <h3 className="font-bold text-gray-700">Redes Sociais</h3>
              <div className="flex space-x-4 mt-2">
                <a href="#" className="text-pink-500 hover:text-pink-600">Instagram</a>
                <a href="#" className="text-pink-500 hover:text-pink-600">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Mapa */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Localização</h2>
          <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
            <p className="text-gray-600">Mapa do Google Maps aparecerá aqui</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contato;