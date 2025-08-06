// client/src/services/api.js

import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const productAPI = {
  // Buscar todos os produtos
  getAllProducts: () => api.get('/products'),

  // Criar novo produto
  createProduct: (productData) => api.post('/products', productData),

  // Atualizar produto
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),

  // Deletar produto
  deleteProduct: (id) => api.delete(`/products/${id}`),
};

// APIs de pedidos
export const orderAPI = {
  // Criar novo pedido
  createOrder: (orderData) => api.post('/orders', orderData),

  // Listar todos os pedidos
  getOrders: () => api.get('/orders'),

  // Buscar um pedido por ID
  getOrder: (id) => api.get(`/orders/${id}`),
};

export default api;
