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

// Adicione os imports:
import AdminLogin from './admin/pages/Login';
import AdminLayout from './admin/components/AdminLayout';
import AdminDashboard from './admin/pages/Dashboard';
import AdminProdutos from './admin/pages/Produtos';
import NovoProduto from './admin/pages/NovoProduto';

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

            {/* Rotas de administração */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="produtos" element={<AdminProdutos />} />
              <Route path="produtos/novo" element={<NovoProduto />} />
              {/* Outras rotas admin serão adicionadas depois */}
            </Route>
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;