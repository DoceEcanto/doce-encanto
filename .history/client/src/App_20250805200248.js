// client/src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { ConfigProvider } from './contexts/ConfigContext';          // ← Import ConfigProvider
import { AuthProvider } from './admin/contexts/AuthContext';        // ← Import AuthProvider
import { CartProvider } from './contexts/CartContext';

import Navbar from './components/Navbar';
import Configuracoes from './admin/pages/Configuracoes';

import Home from './pages/Home';
import Cardapio from './pages/Cardapio';
import Encomendas from './pages/Encomendas';
import Depoimentos from './pages/Depoimentos';
import Contato from './pages/Contato';
import Carrinho from './pages/Carrinho';

import AdminLogin from './admin/pages/Login';
import AdminLayout from './admin/components/AdminLayout';
import AdminDashboard from './admin/pages/Dashboard';
import AdminProdutos from './admin/pages/Produtos';
import NovoProduto from './admin/pages/NovoProduto';

function App() {
  return (
    <ConfigProvider>                   {/* ← Envolve ConfigProvider */}
      <AuthProvider>                   {/* ← Envolve AuthProvider */}
        <CartProvider>                 {/* ← Envolve CartProvider */}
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

                {/* Rotas Admin */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="produtos" element={<AdminProdutos />} />
                  <Route path="produtos/novo" element={<NovoProduto />} />
                  <Route path="configuracoes" element={<Configuracoes />} />
                </Route>
              </Routes>
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;