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

// APIs de pedidos customizados
export const customOrderAPI = {
  // Criar novo pedido customizado
  createOrder: (orderData) => api.post('/custom-orders', orderData),

  // Listar pedidos customizados (com filtros opcionais)
  getOrders: (params) => api.get('/custom-orders', { params }),

  // Buscar um pedido customizado por ID
  getOrder: (id) => api.get(`/custom-orders/${id}`),

  // Atualizar um pedido customizado
  updateOrder: (id, orderData) => api.put(`/custom-orders/${id}`, orderData),

  // Deletar um pedido customizado
  deleteOrder: (id) => api.delete(`/custom-orders/${id}`),
};

// Exportar todas as APIs nomeadas
export { productAPI, orderAPI, customOrderAPI };

export default api;