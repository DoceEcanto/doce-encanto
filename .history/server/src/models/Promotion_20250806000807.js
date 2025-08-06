// server/src/models/Promotion.js

const mongoose = require('mongoose');

const promotionSchema = new mongoose.Schema({
  // Informações básicas
  title: {
    type: String,
    required: true,
    trim: true
  },
  
  description: {
    type: String,
    required: true
  },
  
  // Tipo de promoção
  type: {
    type: String,
    enum: ['percentage', 'fixed', 'buyXgetY', 'freeShipping'],
    required: true
  },
  
  // Valores da promoção
  discountValue: {
    type: Number,
    required: function() {
      return this.type === 'percentage' || this.type === 'fixed';
    }
  },
  
  // Para buyXgetY
  buyQuantity: {
    type: Number,
    required: function() {
      return this.type === 'buyXgetY';
    }
  },
  
  getQuantity: {
    type: Number,
    required: function() {
      return this.type === 'buyXgetY';
    }
  },
  
  // Datas
  startDate: {
    type: Date,
    required: true
  },
  
  endDate: {
    type: Date,
    required: true
  },
  
  // Produtos aplicáveis
  appliesTo: {
    type: String,
    enum: ['all', 'category', 'specific'],
    default: 'all'
  },
  
  categories: [{
    type: String
  }],
  
  productIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  
  // Código promocional (opcional)
  promoCode: {
    type: String,
    unique: true,
    sparse: true
  },
  
  // Limites
  maxUses: {
    type: Number,
    default: 0 // 0 = ilimitado
  },
  
  usedCount: {
    type: Number,
    default: 0
  },
  
  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Destaque
  isFeatured: {
    type: Boolean,
    default: false
  },
  
  // Datas de criação/atualização
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Índices
promotionSchema.index({ startDate: 1, endDate: 1 });
promotionSchema.index({ promoCode: 1 });
promotionSchema.index({ isActive: 1 });

// Middleware para atualizar data de modificação
promotionSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Promotion', promotionSchema);