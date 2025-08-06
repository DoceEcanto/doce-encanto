// server/src/models/Order.js

const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: false  // ← Alterado para false
  },
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  }
});

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true
  },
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
  items: [orderItemSchema],
  total: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'ready', 'delivered'],
    default: 'pending'
  },
  notes: String,
  storeConfig: {
    storeName: String,
    email: String,
    phone: String,
    address: String
  }
}, {
  timestamps: true
});

// Gerar número do pedido automaticamente
orderSchema.pre('save', function(next) {
  if (!this.orderNumber) {
    this.orderNumber = `PED${Date.now().toString().slice(-8)}`;
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);