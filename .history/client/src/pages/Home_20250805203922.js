// client/src/pages/Home.js

import React from 'react';
import { Link } from 'react-router-dom';
import { useConfig } from '../contexts/ConfigContext';

const Home = () => {
  const { config } = useConfig();

  return (
    <div className="container mx-auto px-4 py-12 text-center">
      <h1 className="text-5xl font-bold text-primary mb-6">
        {config?.storeName || 'Doce Encanto'}
      </h1>
      <p className="text-xl text-gray-700 mb-8">
        {config?.slogan || 'Seu cantinho de doces e encantos'}
      </p>
      <button className="bg-primary text-white px-8 py-3 rounded-full text-lg hover:bg-opacity-90 transition">
        <Link to="/cardapio">Ver Cardápio</Link>
      </button>
      
      {/* Banner de destaque */}
      <div className="mt-12 bg-secondary rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Novidades!</h2>
        <p className="text-gray-700">Frete Calculado por Distância, em Compras Acima de R$ 100,00 o frete fica grátis</p>
      </div>
    </div>
  );
};

export default Home;