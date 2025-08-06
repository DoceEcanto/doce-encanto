// server/setupAdmin.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config(); // Carregar variáveis de ambiente

// Importar o model de AdminUser
const AdminUser = require('./src/models/AdminUser');

// URI do MongoDB (do .env ou fallback para desenvolvimento)
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://doceencanto_user:SenhaForte123!@doceencantocluster.xxxxx.mongodb.net/doceencanto?retryWrites=true&w=majority';

// Conectar ao MongoDB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('✅ Conectado ao MongoDB');
  createAdminUser();
}).catch((err) => {
  console.error('❌ Erro ao conectar ao MongoDB:', err.message);
  process.exit(1);
});

const createAdminUser = async () => {
  try {
    // Verificar se usuário já existe
    const existingUser = await AdminUser.findOne({ email: 'admin@doceencanto.com' });
    
    if (existingUser) {
      console.log('⚠️  Usuário admin já existe!');
      console.log('Email:', existingUser.email);
      process.exit(0);
    }

    // Criar novo usuário admin
    const adminUser = new AdminUser({
      email: 'admin@doceencanto.com',
      password: 'admin123', // Senha em texto plano (será criptografada automaticamente)
      name: 'Administrador'
    });

    await adminUser.save();
    
    console.log('✅ Usuário admin criado com sucesso!');
    console.log('Email:', adminUser.email);
    console.log('Nome:', adminUser.name);
    console.log('Senha: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao criar usuário admin:', error.message);
    process.exit(1);
  }
};