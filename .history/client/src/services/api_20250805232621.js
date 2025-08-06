// client/src/services/api.js

import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Interceptor para adicionar token de autenticação automaticamente
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const productAPI = {
  getAllProducts: () => api.get('/products'),
  createProduct: (productData) => api.post('/products', productData),
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),
  deleteProduct: (id) => api.delete(`/products/${id}`)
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
  // Enviar um novo depoimento (público)
  createTestimonial: (testimonialData) =>
    api.post('/testimonials', testimonialData),

  // Listar depoimentos aprovados (público)
  getApprovedTestimonials: (params) =>
    api.get('/testimonials/approved', { params }),

  // Admin: listar todos os depoimentos (autenticado)
  getAllTestimonials: (params) =>
    api.get('/testimonials', { params }),

  // Admin: atualizar status de um depoimento
  updateTestimonialStatus: (id, statusData) =>
    api.put(`/testimonials/${id}/status`, statusData),

  // Admin: deletar um depoimento
  deleteTestimonial: (id) => api.delete(`/testimonials/${id}`)
};

// Exportar todas as APIs nomeadas
export { productAPI, orderAPI, customOrderAPI, testimonialAPI };

export default api;