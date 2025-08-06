// client/src/pages/Checkout.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useConfig } from '../contexts/ConfigContext';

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
    setCustomerInfo(prev => ({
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
    cartItems.forEach(item => {
      summary += `- ${item.name} (x${item.quantity}) R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}\n`;
    });
    
    summary += `\n*Total:* R$ ${getTotalPrice().toFixed(2).replace('.', ',')}\n\n`;
    
    if (customerInfo.notes) {
      summary += `*Observações:* ${customerInfo.notes}\n\n`;
    }
    
    return summary;
  };

  const sendToWhatsApp = () => {
    if (config && config.whatsapp) {
      const message = encodeURIComponent(generateOrderSummary() + `*Forma de Pagamento:* WhatsApp\n\nAguardando confirmação do pedido.`);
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

      const pixCode = `00020126${(26 + pixKey.length).toString().padStart(2, '0')}0014BR.GOV.BCB.PIX01${pixKey.length.toString().padStart(2, '0')}${pixKey}520400005303986540${amount.toFixed(2).length.toString().padStart(2, '0')}${amount.toFixed(2).replace('.', '')}5802BR59${merchantName.length.toString().padStart(2, '0')}${merchantName}60${merchantCity.length.toString().padStart(2, '0')}${merchantCity}62${(4 + txid.length).toString().padStart(2, '0')}05${txid.length.toString().padStart(2, '0')}${txid}6304`;

      const qrCodeUrl = `https://gerarqrcodepix.com.br/api/v1?nome=${encodeURIComponent(merchantName)}&cidade=${encodeURIComponent(merchantCity)}&valor=${amount}&descricao=Pedido ${config.storeName}&txid=${txid}`;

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

  const handlePlaceOrder = () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      alert('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    if (activePayment === 'whatsapp') {
      sendToWhatsApp();
    } else if (activePayment === 'pix') {
      generatePixPayment();
    }
  };

  if (orderPlaced) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
          <div className="text-5xl mb-4">✅</div>
          <h1 className="text-3xl font-bold text-primary mb-4">Pedido Realizado!</h1>
          <p className="text-gray-600 mb-6">
            Seu pedido foi enviado com sucesso! Em breve entraremos em contato.
          </p>
          <div className="bg-gray-50 p-4 rounded mb-6">
            <p className="text-sm text-gray-600">
              Pedido #{Math.floor(Math.random() * 10000)}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/')}
              className="bg-primary text-white px-6 py-3 rounded-full hover:bg-opacity-90 transition"
            >
              Voltar para Home
            </button>
            <button 
              onClick={() => navigate('/cardapio')}
              className="border border-primary text-primary px-6 py-3 rounded-full hover:bg-primary hover:text-white transition"
            >
              Fazer Outro Pedido
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-primary mb-8 text-center">Finalizar Pedido</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Informações do Cliente */}
          {/* ... (sem alterações nesta parte) ... */}

          {/* Formas de Pagamento */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Forma de Pagamento</h2>
            <div className="space-y-4">
              {config?.paymentMethods?.whatsapp?.enabled !== false && (
                <div 
                  className={`border-2 rounded-lg p-4 cursor-pointer transition ${activePayment === 'whatsapp' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-200'}`}
                  onClick={() => setActivePayment('whatsapp')}
                >
                  {/* ... conteúdo WhatsApp ... */}
                </div>
              )}

              {config?.paymentMethods?.pix?.enabled && (
                <div 
                  className={`border-2 rounded-lg p-4 cursor-pointer transition ${activePayment === 'pix' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-200'}`}
                  onClick={() => setActivePayment('pix')}
                >
                  {/* ... conteúdo PIX ... */}
                </div>
              )}

              {config?.paymentMethods?.card?.enabled ? (
                <div 
                  className={`border-2 rounded-lg p-4 cursor-pointer transition ${activePayment === 'card' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-200'}`}
                  onClick={() => setActivePayment('card')}
                >
                  {/* ... conteúdo Cartão ... */}
                </div>
              ) : (
                <div className="border-2 border-gray-200 rounded-lg p-4 opacity-50">
                  {/* ... conteúdo Cartão indisponível ... */}
                </div>
              )}
            </div>

            {/* Área PIX */}
            {