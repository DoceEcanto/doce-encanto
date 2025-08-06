// client/src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cardapio from './pages/Cardapio';
import Encomendas from './pages/Encomendas';
import Depoimentos from './pages/Depoimentos';
import Contato from './pages/Contato';
import Carrinho from './pages/Carrinho';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-rose-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cardapio" element={<Cardapio />} />
            <Route path="/encomendas" element={<Encomendas />} />
            <Route path="/depoimentos" element={<Depoimentos />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/carrinho" element={<Carrinho />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;