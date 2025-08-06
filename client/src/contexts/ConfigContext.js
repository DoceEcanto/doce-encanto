// client/src/contexts/ConfigContext.js

import React, { createContext, useState, useContext, useEffect } from 'react';
import { configService } from '../services/configService';

const ConfigContext = createContext();

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};

export const ConfigProvider = ({ children }) => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const response = await configService.getConfig();
      setConfig(response.data);
    } catch (err) {
      console.error('Erro ao carregar configurações:', err);
      // Configurações padrão
      setConfig({
        storeName: 'Doce Encanto',
        slogan: 'Seu cantinho de doces e encantos',
        primaryColor: '#f472b6',
        secondaryColor: '#fbcfe8',
        backgroundColor: '#fffaf0'
      });
    } finally {
      setLoading(false);
    }
  };

  const updateConfig = async (newConfig, token) => {
    try {
      const response = await configService.updateConfig(newConfig, token);
      setConfig(response.data);
      return { success: true, data: response.data };
    } catch (err) {
      return { 
        success: false, 
        message: err.response?.data?.message || 'Erro ao atualizar configurações' 
      };
    }
  };

  const value = {
    config,
    loading,
    fetchConfig,
    updateConfig
  };

  return (
    <ConfigContext.Provider value={value}>
      {children}
    </ConfigContext.Provider>
  );
};