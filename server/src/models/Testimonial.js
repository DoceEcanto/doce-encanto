// server/src/models/Testimonial.js

const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  // Informações do cliente
  customerName: {
    type: String,
    required: true
  },
  
  customerEmail: {
    type: String,
    required: true
  },
  
  // Depoimento
  comment: {
    type: String,
    required: true,
    maxlength: 500
  },
  
  // Avaliação (1-5 estrelas)
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  
  // Status de aprovação
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  
  // Data de criação
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  // Notas internas (apenas admin)
  internalNotes: {
    type: String
  }
});

// Índices para buscas
testimonialSchema.index({ status: 1 });
testimonialSchema.index({ rating: 1 });
testimonialSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);