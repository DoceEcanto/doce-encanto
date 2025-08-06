// client/src/pages/Home.js

import React from 'react';

const Home = () => {
  return (
    <div className="container mx-auto px-4 py-12 text-center">
      <h1 className="text-5xl font-bold text-pink-500 mb-6">Bem-vindo ao Doce Encanto</h1>
      <p className="text-xl text-gray-700 mb-8">
        O lugar mais doce da cidade! Bolos, doces e muito mais.
      </p>
      <button className="bg-pink-500 text-white px-8 py-3 rounded-full text-lg hover:bg-pink-600 transition">
        Ver Cardápio
      </button>
    </div>
  );
};

export default Home;