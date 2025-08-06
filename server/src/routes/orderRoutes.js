// server/src/routes/orderRoutes.js

const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const StoreConfig = require('../models/StoreConfig');
const nodemailer = require('nodemailer');
const auth = require('../middleware/auth');

// Função para enviar email de confirmação
const sendOrderConfirmationEmail = async (order, storeConfig) => {
  try {
    // Configurar transporte de email - CORRIGIDO
    const transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // Gerar conteúdo da nota fiscal
    const notaFiscal = generateInvoiceContent(order, storeConfig);
    const htmlContent = generateInvoiceHTML(order, storeConfig);

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: order.customer.email,
      subject: ` Pedido Confirmado #${order.orderNumber} - ${storeConfig.storeName}`,
      text: notaFiscal,
      html: htmlContent
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('📧 Email enviado com sucesso!');
    console.log('ID da mensagem:', info.messageId);
  } catch (error) {
    console.error('❌ Erro ao enviar email:', error);
    console.error('Detalhes do erro:', error.message);
  }
};

// POST - Criar novo pedido
router.post('/', async (req, res) => {
  try {
    const { customer, items, total, paymentMethod, notes } = req.body;

    console.log('📥 Recebendo pedido:', { customer, total, paymentMethod });

    // Verificar se cliente preencheu email
    if (!customer.email) {
      console.log('⚠️ Cliente não preencheu email, não enviando nota fiscal');
    }

    // Obter configurações da loja
    const storeConfig = await StoreConfig.getConfig();
    console.log('🏪 Configurações da loja:', storeConfig.storeName);

    // Criar pedido
    const order = new Order({
      customer,
      items,
      total,
      paymentMethod,
      notes,
      storeConfig: {
        storeName: storeConfig.storeName,
        email: storeConfig.email,
        phone: storeConfig.phone,
        address: storeConfig.address
      }
    });

    await order.save();
    console.log('✅ Pedido salvo com sucesso:', order.orderNumber);

    // Enviar email com nota fiscal (se email foi fornecido)
    if (customer.email) {
      console.log('📧 Enviando nota fiscal para:', customer.email);
      await sendOrderConfirmationEmail(order, storeConfig);
    }

    res.status(201).json(order);
  } catch (err) {
    console.error('❌ Erro ao criar pedido:', err);
    res.status(400).json({ message: err.message });
  }
});

// Gerar conteúdo da nota fiscal em texto
const generateInvoiceContent = (order, storeConfig) => {
  let content = `=== NOTA FISCAL ELETRÔNICA ===\n\n`;
  content += `ESTABELECIMENTO: ${storeConfig.storeName}\n`;
  content += `CNPJ: ${storeConfig.cnpj || 'Não informado'}\n`;
  content += `ENDEREÇO: ${storeConfig.address}\n`;
  content += `TELEFONE: ${storeConfig.phone}\n`;
  content += `EMAIL: ${storeConfig.email}\n\n`;

  content += `PEDIDO #: ${order.orderNumber}\n`;
  content += `DATA: ${new Date(order.createdAt).toLocaleDateString('pt-BR')}\n`;
  content += `HORA: ${new Date(order.createdAt).toLocaleTimeString('pt-BR')}\n\n`;

  content += `CLIENTE:\n`;
  content += `NOME: ${order.customer.name}\n`;
  content += `EMAIL: ${order.customer.email}\n`;
  content += `TELEFONE: ${order.customer.phone}\n`;
  content += `ENDEREÇO: ${order.customer.address}\n\n`;

  content += `ITENS DO PEDIDO:\n`;
  content += `----------------------------------------\n`;
  order.items.forEach(item => {
    content += `${item.name}\n`;
    content += `  Quantidade: ${item.quantity}\n`;
    content += `  Preço Unitário: R$ ${item.price.toFixed(2).replace('.', ',')}\n`;
    content += `  Subtotal: R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}\n\n`;
  });

  content += `----------------------------------------\n`;
  content += `TOTAL DO PEDIDO: R$ ${order.total.toFixed(2).replace('.', ',')}\n`;
  content += `FORMA DE PAGAMENTO: ${getPaymentMethodName(order.paymentMethod)}\n\n`;

  content += `STATUS: ${getStatusName(order.status)}\n\n`;
  content += `OBRIGADO PELA PREFERÊNCIA!\n`;
  content += `${storeConfig.storeName} - ${new Date().getFullYear()}\n`;

  return content;
};

// Gerar HTML da nota fiscal
const generateInvoiceHTML = (order, storeConfig) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Nota Fiscal - Pedido ${order.orderNumber}</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 800px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; border-bottom: 2px solid #f472b6; padding-bottom: 20px; margin-bottom: 30px; }
        .section { margin-bottom: 20px; }
        .section-title { font-size: 18px; font-weight: bold; color: #f472b6; margin-bottom: 10px; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .info-item { margin-bottom: 5px; }
        .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .items-table th, .items-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        .items-table th { background-color: #f8f8f8; }
        .total-section { text-align: right; font-size: 18px; font-weight: bold; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${storeConfig.storeName}</h1>
          <p>Nota Fiscal Eletrônica</p>
        </div>
        
        <div class="section">
          <div class="info-grid">
            <div>
              <div class="section-title">Dados da Loja</div>
              <div class="info-item"><strong>Nome:</strong> ${storeConfig.storeName}</div>
              <div class="info-item"><strong>CNPJ:</strong> ${storeConfig.cnpj || 'Não informado'}</div>
              <div class="info-item"><strong>Endereço:</strong> ${storeConfig.address}</div>
              <div class="info-item"><strong>Telefone:</strong> ${storeConfig.phone}</div>
              <div class="info-item"><strong>Email:</strong> ${storeConfig.email}</div>
            </div>
            <div>
              <div class="section-title">Dados do Pedido</div>
              <div class="info-item"><strong>Número:</strong> ${order.orderNumber}</div>
              <div class="info-item"><strong>Data:</strong> ${new Date(order.createdAt).toLocaleDateString('pt-BR')}</div>
              <div class="info-item"><strong>Hora:</strong> ${new Date(order.createdAt).toLocaleTimeString('pt-BR')}</div>
              <div class="info-item"><strong>Status:</strong> ${getStatusName(order.status)}</div>
              <div class="info-item"><strong>Pagamento:</strong> ${getPaymentMethodName(order.paymentMethod)}</div>
            </div>
          </div>
        </div>
        
        <div class="section">
          <div class="section-title">Dados do Cliente</div>
          <div class="info-grid">
            <div class="info-item"><strong>Nome:</strong> ${order.customer.name}</div>
            <div class="info-item"><strong>Email:</strong> ${order.customer.email}</div>
            <div class="info-item"><strong>Telefone:</strong> ${order.customer.phone}</div>
            <div class="info-item"><strong>Endereço:</strong> ${order.customer.address}</div>
          </div>
        </div>
        
        <div class="section">
          <div class="section-title">Itens do Pedido</div>
          <table class="items-table">
            <thead>
              <tr>
                <th>Produto</th>
                <th>Quantidade</th>
                <th>Preço Unitário</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${order.items.map(item => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.quantity}</td>
                  <td>R$ ${item.price.toFixed(2).replace('.', ',')}</td>
                  <td>R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        
        <div class="total-section">
          TOTAL DO PEDIDO: R$ ${order.total.toFixed(2).replace('.', ',')}
        </div>
        
        <div class="footer">
          <p>Obrigado pela preferência!</p>
          <p>${storeConfig.storeName} - ${new Date().getFullYear()}</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Funções auxiliares
const getPaymentMethodName = (method) => {
  const methods = {
    whatsapp: 'Pedido via WhatsApp',
    pix: 'PIX',
    card: 'Cartão de Crédito'
  };
  return methods[method] || method;
};

const getStatusName = (status) => {
  const statuses = {
    pending: 'Pendente',
    confirmed: 'Confirmado',
    preparing: 'Em Preparação',
    ready: 'Pronto',
    delivered: 'Entregue'
  };
  return statuses[status] || status;
};

// GET - Listar todos os pedidos (apenas admin)
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET - Obter pedido por ID
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Pedido não encontrado' });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;