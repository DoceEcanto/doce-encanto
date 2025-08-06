// server/src/server.js

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const configRoutes = require('./routes/configRoutes');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');           // ← Nova linha
const uploadRoutes = require('./routes/uploadRoutes');  
const orderRoutes = require('./routes/orderRoutes');     // ← Import uploadRoutes
const customOrderRoutes = require('./routes/customOrderRoutes');
const testimonialRoutes = require('./routes/testimonialRoutes');
const promotionRoutes = require('./routes/promotionRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rota de teste
app.get('/', (req, res) => {
  res.json({ message: '🍕 Bem-vindo ao backend da Doce Encanto!' });
});

// Rotas públicas
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/config', configRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/upload', uploadRoutes);                        // ← Adiciona rota upload
app.use('/api/custom-orders', customOrderRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/promotions', promotionRoutes);

// Conexão com MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('✅ Conectado ao MongoDB Atlas');
}).catch((err) => {
  console.error('❌ Erro ao conectar ao MongoDB:', err);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});