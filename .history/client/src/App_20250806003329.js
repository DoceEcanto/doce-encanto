// client/src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { ConfigProvider } from './contexts/ConfigContext';
import { AuthProvider } from './admin/contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import DynamicStyles from './components/DynamicStyles';
import Footer from './components/Footer';    // ← Import Footer

import Navbar from './components/Navbar';
import Configuracoes from './admin/pages/Configuracoes';

import Home from './pages/Home';
import Cardapio from './pages/Cardapio';
import Encomendas from './pages/Encomendas';
import Depoimentos from './pages/Depoimentos';
import Contato from './pages/Contato';
import Carrinho from './pages/Carrinho';
import Checkout from './pages/Checkout';

import AdminLogin from './admin/pages/Login';
import AdminLayout from './admin/components/AdminLayout';
import AdminDashboard from './admin/pages/Dashboard';
import AdminProdutos from './admin/pages/Produtos';
import NovoProduto from './admin/pages/NovoProduto';
import AdminEncomendas from './admin/pages/Encomendas';
import AdminDepoimentos from './admin/pages/Depoimentos';
import EditarProduto from './admin/pages/EditarProduto';
import AdminPromocoes from './admin/pages/Promocoes';
import NovaPromocao from './admin/pages/NovaPromocao';
import EditarPromocao from './admin/pages/EditarPromocao';

function App() {
  return (
    <ConfigProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <div className="min-h-screen bg-rose-50">
              <DynamicStyles />
              <Navbar />

              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cardapio" element={<Cardapio />} />
                <Route path="/encomendas" element={<Encomendas />} />
                <Route path="/depoimentos" element={<Depoimentos />} />
                <Route path="/contato" element={<Contato />} />
                <Route path="/carrinho" element={<Carrinho />} />
                <Route path="/checkout" element={<Checkout />} />

                {/* Rotas Admin */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="produtos" element={<AdminProdutos />} />
                  <Route path="produtos/novo" element={<NovoProduto />} />
                  <Route path="encomendas" element={<AdminEncomendas />} />
                  <Route path="configuracoes" element={<Configuracoes />} />
                  <Route path="depoimentos" element={<AdminDepoimentos />} />
                  <Route path="produtos/editar/:id" element={<EditarProduto />} />
                  <Route path="promocoes" element={<AdminPromocoes />} />
                  <Route path="promocoes/nova" element={<NovaPromocao />} />
                  <Route path="promocoes/editar/:id" element={<EditarPromocao />} />
                </Route>
              </Routes>

              <Footer />  {/* ← Adiciona Footer */}
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;