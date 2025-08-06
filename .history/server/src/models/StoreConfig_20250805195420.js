// server/src/models/StoreConfig.js

const mongoose = require('mongoose');

const storeConfigSchema = new mongoose.Schema({
  // Informações básicas
  storeName: {
    type: String,
    default: 'Doce Encanto'
  },
  slogan: {
    type: String,
    default: 'Seu cantinho de doces e encantos'
  },
  logo: {
    type: String,
    default: '' // URL do logo
  },
  
  // Cores personalizadas
  primaryColor: {
    type: String,
    default: '#f472b6' // Rosa principal
  },
  secondaryColor: {
    type: String,
    default: '#fbcfe8' // Rosa claro
  },
  backgroundColor: {
    type: String,
    default: '#fffaf0' // Fundo quente
  },
  
  // Contatos
  phone: {
    type: String,
    default: '(49) 99999-9999'
  },
  email: {
    type: String,
    default: 'contato@doceencanto.com'
  },
  address: {
    type: String,
    default: 'Rua das Flores, 123 - Centro, Lages - SC'
  },
  whatsapp: {
    type: String,
    default: '5549999999999'
  },
  
  // Redes sociais
  instagram: {
    type: String,
    default: 'doceencanto'
  },
  facebook: {
    type: String,
    default: 'doceencanto'
  },
  
  // Horário de funcionamento
  businessHours: {
    type: String,
    default: 'Segunda a Sexta: 8h às 18h\nSábado: 8h às 14h'
  },
  
  // Configurações do WhatsApp
  whatsappMessage: {
    type: String,
    default: 'Olá! Gostaria de fazer um pedido no Doce Encanto.'
  },
  
  // Configurações gerais
  enableWhatsAppButton: {
    type: Boolean,
    default: true
  },
  enableFloatingButton: {
    type: Boolean,
    default: true
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Garantir que sempre exista apenas um documento de configuração
storeConfigSchema.statics.getConfig = async function() {
  let config = await this.findOne();
  if (!config) {
    config = new this();
    await config.save();
  }
  return config;
};

module.exports = mongoose.model('StoreConfig', storeConfigSchema);