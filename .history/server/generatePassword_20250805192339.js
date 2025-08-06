// server/generatePassword.js

const bcrypt = require('bcryptjs');

const password = 'Am382416'; // Sua senha

bcrypt.hash(password, 12).then(hash => {
  console.log('Senha criptografada:');
  console.log(hash);
  
  console.log('\nDocumento MongoDB:');
  console.log(JSON.stringify({
    email: "admin@doceencanto.com",
    password: hash,
    name: "Administrador",
    createdAt: new Date()
  }, null, 2));
});