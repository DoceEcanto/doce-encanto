// server/src/routes/customOrderRoutes.js

const express = require('express');
const router = express.Router();
const CustomOrder = require('../models/CustomOrder');
const StoreConfig = require('../models/StoreConfig');
const nodemailer = require('nodemailer');
const auth = require('../middleware/auth');

// POST - Criar nova encomenda (pública)
router.post('/', async (req, res) => {
  try {
    const orderData = req.body;
    
    // Obter configurações da loja
    const storeConfig = await StoreConfig.getConfig();
    
    // Criar encomenda
    const customOrder = new CustomOrder({
      ...orderData,
      storeConfig: {
        storeName: storeConfig.storeName,
        email: storeConfig.email,
        phone: storeConfig.phone,
        address: storeConfig.address
      }
    });
    
    await customOrder.save();
    
    // Enviar notificação por email para a loja
    await sendNotificationToStore(customOrder, storeConfig);
    
    // Enviar confirmação para o cliente
    await sendConfirmationToCustomer(customOrder, storeConfig);
    
    res.status(201).json(customOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Função para enviar notificação para a loja
const sendNotificationToStore = async (order, storeConfig) => {
  try {
    const transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: storeConfig.email || process.env.EMAIL_USER,
      subject: ` Nova Encomenda #${order._id.toString().slice(-6)} - ${storeConfig.storeName}`,
      html: `
        <h2>Nova Encomenda Recebida</h2>
        <p><strong>Cliente:</strong> ${order.customer.name}</p>
        <p><strong>Email:</strong> ${order.customer.email}</p>
        <p><strong>Telefone:</strong> ${order.customer.phone}</p>
        <p><strong>Tipo de Evento:</strong> ${getEventTypeName(order.eventType)}</p>
        <p><strong>Data do Evento:</strong> ${new Date(order.eventDate).toLocaleDateString('pt-BR')}</p>
        <p><strong>Número de Convidados:</strong> ${order.guests}</p>
        <p><strong>Orçamento Estimado:</strong> R$ ${order.budget.toFixed(2).replace('.', ',')}</p>
        <p><strong>Descrição:</strong> ${order.description}</p>
        <p><strong>Status:</strong> ${getStatusName(order.status)}</p>
        <p><a href="http://localhost:3000/admin/encomendas">Ver no Painel Admin</a></p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('📧 Notificação de encomenda enviada para a loja');
  } catch (error) {
    console.error('❌ Erro ao enviar notificação para a loja:', error);
  }
};

// Função para enviar confirmação para o cliente
const sendConfirmationToCustomer = async (order, storeConfig) => {
  try {
    const transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: order.customer.email,
      subject: `Encomenda Recebida - ${storeConfig.storeName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #f472b6; text-align: center;">${storeConfig.storeName}</h1>
          <h2 style="color: #333; text-align: center;">Encomenda Recebida!</h2>
          
          <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #f472b6;">Detalhes da Encomenda</h3>
            <p><strong>Número:</strong> #${order._id.toString().slice(-6)}</p>
            <p><strong>Cliente:</strong> ${order.customer.name}</p>
            <p><strong>Tipo de Evento:</strong> ${getEventTypeName(order.eventType)}</p>
            <p><strong>Data do Evento:</strong> ${new Date(order.eventDate).toLocaleDateString('pt-BR')}</p>
            <p><strong>Número de Convidados:</strong> ${order.guests}</p>
            <p><strong>Descrição:</strong> ${order.description}</p>
          </div>
          
          <div style="background: #fff3f8; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #f472b6;">Próximos Passos</h3>
            <p>Em breve entraremos em contato para confirmar os detalhes e enviar o orçamento.</p>
            <p>Qualquer dúvida, entre em contato:</p>
            <p><strong>Telefone:</strong> ${storeConfig.phone}</p>
            <p><strong>Email:</strong> ${storeConfig.email}</p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
            <p>Obrigado por escolher ${storeConfig.storeName}!</p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('📧 Confirmação enviada para o cliente');
  } catch (error) {
    console.error('❌ Erro ao enviar confirmação para o cliente:', error);
  }
};

// GET - Listar todas as encomendas (apenas admin)
router.get('/', auth, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = status ? { status } : {};
    
    const orders = await CustomOrder.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await CustomOrder.countDocuments(query);
    
    res.json({
      orders,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET - Obter encomenda por ID (apenas admin)
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await CustomOrder.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Encomenda não encontrada' });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT - Atualizar encomenda (apenas admin)
router.put('/:id', auth, async (req, res) => {
  try {
    const order = await CustomOrder.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!order) {
      return res.status(404).json({ message: 'Encomenda não encontrada' });
    }
    
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Deletar encomenda (apenas admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const order = await CustomOrder.findByIdAndDelete(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Encomenda não encontrada' });
    }
    
    res.json({ message: 'Encomenda deletada com sucesso' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Funções auxiliares
const getEventTypeName = (eventType) => {
  const types = {
    'aniversario': 'Aniversário',
    'casamento': 'Casamento',
    'festa-infantil': 'Festa Infantil',
    'corporativo': 'Evento Corporativo',
    'outro': 'Outro'
  };
  return types[eventType] || eventType;
};

const getStatusName = (status) => {
  const statuses = {
    'pending': 'Pendente',
    'contacted': 'Contatado',
    'quote-sent': 'Orçamento Enviado',
    'confirmed': 'Confirmado',
    'preparing': 'Em Preparação',
    'ready': 'Pronto',
    'delivered': 'Entregue',
    'cancelled': 'Cancelado'
  };
  return statuses[status] || status;
};

module.exports = router;