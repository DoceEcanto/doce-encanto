// client/src/pages/Checkout.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useConfig } from '../contexts/ConfigContext';
import { orderAPI } from '../services/api'; // ✅ Importação adicionada

const Checkout = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const { config } = useConfig();
  const navigate = useNavigate();

  const [activePayment, setActivePayment] = useState('whatsapp');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    notes: ''
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pixData, setPixData] = useState({
    code: '',
    qrCode: ''
  });

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold text-primary mb-6">Checkout</h1>
        <p className="text-gray-600 mb-8">Seu carrinho está vazio</p>
        <button
          onClick={() => navigate('/cardapio')}
          className="bg-primary text-white px-6 py-3 rounded-full hover:bg-opacity-90 transition"
        >
          Ver Cardápio
        </button>
      </div>
    );
  }

  const handleCustomerInfoChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const generateOrderSummary = () => {
    let summary = `*PEDIDO - ${config?.storeName || 'Doce Encanto'}*\n\n`;
    summary += `*Cliente:* ${customerInfo.name}\n`;
    summary += `*Telefone:* ${customerInfo.phone}\n`;
    summary += `*Endereço:* ${customerInfo.address}\n\n`;

    summary += `*Itens do Pedido:*\n`;
    cartItems.forEach((item) => {
      summary += `- ${item.name} (x${item.quantity}) R$ ${(item.price * item.quantity)
        .toFixed(2)
        .replace('.', ',')}\n`;
    });

    summary += `\n*Total:* R$ ${getTotalPrice().toFixed(2).replace('.', ',')}\n\n`;

    if (customerInfo.notes) {
      summary += `*Observações:* ${customerInfo.notes}\n\n`;
    }

    return summary;
  };

  const sendToWhatsApp = () => {
    if (config && config.whatsapp) {
      const message = encodeURIComponent(
        generateOrderSummary() +
          `*Forma de Pagamento:* WhatsApp\n\nAguardando confirmação do pedido.`
      );
      const url = `https://wa.me/${config.whatsapp}?text=${message}`;
      window.open(url, '_blank');
      clearCart();
      setOrderPlaced(true);
    }
  };

  const generatePixPayment = async () => {
    setLoading(true);
    try {
      if (!config?.paymentMethods?.pix?.key) {
        alert('Chave PIX não configurada. Contate o administrador.');
        setLoading(false);
        return;
      }

      const pixKey = config.paymentMethods.pix.key;
      const merchantName = config.paymentMethods.pix.name || config.storeName || 'Doce Encanto';
      const merchantCity = config.paymentMethods.pix.city || 'Lages';
      const amount = getTotalPrice();
      const txid = `PEDIDO${Date.now()}`;

      const pixCode = `00020126${(26 + pixKey.length)
        .toString()
        .padStart(2, '0')}0014BR.GOV.BCB.PIX01${pixKey
        .length.toString()
        .padStart(2, '0')}${pixKey}520400005303986540${amount
        .toFixed(2)
        .length.toString()
        .padStart(2, '0')}${amount
        .toFixed(2)
        .replace('.', '')}5802BR59${merchantName
        .length.toString()
        .padStart(2, '0')}${merchantName}60${merchantCity
        .length.toString()
        .padStart(2, '0')}${merchantCity}62${(4 + txid.length)
        .toString()
        .padStart(2, '0')}05${txid
        .length.toString()
        .padStart(2, '0')}${txid}6304`;

      const qrCodeUrl = `https://gerarqrcodepix.com.br/api/v1?nome=${encodeURIComponent(
        merchantName
      )}&cidade=${encodeURIComponent(
        merchantCity
      )}&valor=${amount}&descricao=Pedido ${config.storeName}&txid=${txid}`;

      setPixData({
        code: pixCode,
        qrCode: qrCodeUrl
      });

      setActivePayment('pix');
    } catch (error) {
      console.error('Erro ao gerar PIX:', error);
      alert('Erro ao gerar pagamento PIX. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const copyPixCode = () => {
    navigator.clipboard.writeText(pixData.code);
    alert('Código PIX copiado para a área de transferência!');
  };

  // ✅ Função para salvar pedido
  const saveOrder = async (paymentMethod) => {
    try {
      const orderData = {
        customer: customerInfo,
        items: cartItems,
        total: getTotalPrice(),
        paymentMethod,
        notes: customerInfo.notes
      };

      await orderAPI.createOrder(orderData);
      console.log('Pedido salvo com sucesso!');
    } catch (error) {
      console.error('Erro ao salvar pedido:', error);
    }
  };

  // ✅ Atualização da função handlePlaceOrder
  const handlePlaceOrder = async () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      alert('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    if (activePayment === 'whatsapp') {
      await saveOrder('whatsapp');
      sendToWhatsApp();
    } else if (activePayment === 'pix') {
      await saveOrder('pix');
      generatePixPayment();
    } else if (activePayment === 'card') {
      await saveOrder('card');
      // Processar pagamento por cartão (implementar depois)
    }
  };

  // ... (restante do componente permanece igual, sem alterações)

  return (
    // JSX completo conforme seu código original
    // (sem alterações na estrutura visual)
  );
};

export default Checkout;
