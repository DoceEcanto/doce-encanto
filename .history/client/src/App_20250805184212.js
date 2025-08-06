// client/src/App.js

import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-rose-50 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-pink-500">🍩 Doce Encanto</h1>
      <p className="mt-2 text-lg text-pink-700">Seu cantinho de doces e encantos</p>
      <button className="mt-6 px-6 py-3 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition">
        Ver Cardápio
      </button>
    </div>
  );
}

export default App;