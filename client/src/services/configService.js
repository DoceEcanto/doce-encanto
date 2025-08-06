// client/src/services/configService.js

import api from './api';

export const configService = {
  // Obter configurações
  getConfig: () => api.get('/config'),
  
  // Atualizar configurações (requer autenticação)
  updateConfig: (configData, token) => {
    return api.put('/config', configData, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
};