// client/src/admin/services/authService.js

import api from '../../services/api';

export const authService = {
  // Login
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  // Registro (apenas para desenvolvimento)
  register: async (email, password, name) => {
    const response = await api.post('/auth/register', { email, password, name });
    return response.data;
  },

  // Verificar se usuário está logado
  getCurrentUser: () => {
    const token = localStorage.getItem('adminToken');
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        id: payload.userId,
        email: payload.email
      };
    } catch {
      return null;
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('adminToken');
  }
};