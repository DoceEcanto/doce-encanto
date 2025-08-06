// server/src/models/CustomOrder.js

const mongoose = require('mongoose');

const customOrderSchema = new mongoose.Schema({
  // Informações do cliente
  customer: {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    address: {
      type: String,
      required: true
    }
  },
  
  // Detalhes da encomenda
  eventType: {
    type: String,
    required: true,
    enum: ['aniversario', 'casamento', 'festa-infantil', 'corporativo', 'outro']
  },
  
  eventDate: {
    type: Date,
    required: true
  },
  
  guests: {
    type: Number,
    required: true,
    min: 1
  },
  
  description: {
    type: String,
    required: true
  },
  
  budget: {
    type: Number,
    required: true
  },
  
  // Preferências
  flavors: [{
    type: String
  }],
  
  decorations: [{
    type: String
  }],
  
  delivery: {
    type: Boolean,
    default: false
  },
  
  deliveryAddress: {
    type: String
  },
  
  // Status e acompanhamento
  status: {
    type: String,
    enum: ['pending', 'contacted', 'quote-sent', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'],
    default: 'pending'
  },
  
  // Notas internas
  internalNotes: {
    type: String
  },
  
  // Configurações da loja no momento do pedido
  storeConfig: {
    storeName: String,
    email: String,
    phone: String,
    address: String
  }
}, {
  timestamps: true
});

// Índices para buscas
customOrderSchema.index({ 'customer.name': 1 });
customOrderSchema.index({ 'customer.email': 1 });
customOrderSchema.index({ status: 1 });
customOrderSchema.index({ eventDate: 1 });

module.exports = mongoose.model('CustomOrder', customOrderSchema);