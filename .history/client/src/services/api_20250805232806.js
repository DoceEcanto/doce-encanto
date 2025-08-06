// client/src/services/api.js

import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Interceptor para adicionar token de autenticação automaticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

const getAuthToken = () => {
  return localStorage.getItem('adminToken');
};

export const productAPI = {
  getAllProducts: () => api.get('/products'),
  createProduct: (productData) => api.post('/products', productData),
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),
  deleteProduct: (id) => api.delete(`/products/${id}`),
};

export const orderAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrders: () => api.get('/orders'),
  getOrder: (id) => api.get(`/orders/${id}`)
};

export const customOrderAPI = {
  createOrder: (orderData) => api.post('/custom-orders', orderData),
  getOrders: (params) => api.get('/custom-orders', { params }),
  getOrder: (id) => api.get(`/custom-orders/${id}`),
  updateOrder: (id, orderData) => api.put(`/custom-orders/${id}`, orderData),
  deleteOrder: (id) => api.delete(`/custom-orders/${id}`)
};

export const testimonialAPI = {
  // Criar depoimento (público)
  createTestimonial: (testimonialData) => api.post('/testimonials', testimonialData),
  
  // Obter depoimentos aprovados (público)
  getApprovedTestimonials: (params) => api.get('/testimonials/approved', { params }),
  
  // Admin - obter todos os depoimentos
  getAllTestimonials: (params) => api.get('/testimonials', { params }),
  
  // Admin - atualizar status
  updateTestimonialStatus: (id, statusData) => api.put(`/testimonials/${id}/status`, statusData),
  
  // Admin - deletar
  deleteTestimonial: (id) => api.delete(`/testimonials/${id}`)
};

export default api;