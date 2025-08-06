// server/setupAdmin.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Importar o model de AdminUser
const AdminUser = require('./src/models/AdminUser');

// Conectar ao MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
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

createAdminUser();