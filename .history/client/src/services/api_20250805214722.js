// client/src/services/api.js

import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

const orderAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrders: () => api.get('/orders'),
  getOrder: (id) => api.get(`/orders/${id}`)
};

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

export { productAPI, orderAPI };

export default api;