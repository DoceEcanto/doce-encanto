// client/src/services/uploadService.js

import api from './api';

const uploadService = {
  // Upload de imagem
  uploadImage: async (file, token) => {
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Erro ao fazer upload');
    }
  }
};

export default uploadService; // ← Exportação padrão corrigida