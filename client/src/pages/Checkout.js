// client/src/pages/Checkout.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useConfig } from '../contexts/ConfigContext';
import { orderAPI } from '../services/api';

const Checkout = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const { config } = useConfig();
  const navigate = useNavigate();

  const [activePayment, setActivePayment] = useState('whatsapp'); // whatsapp, pix, card
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pixData, setPixData] = useState({ code: '', qrCode: '' });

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
    if (config?.whatsapp) {
      const message = encodeURIComponent(
        generateOrderSummary() +
          `*Forma de Pagamento:* WhatsApp\n\nAguardando confirmação do pedido.`
      );
      window.open(`https://wa.me/${config.whatsapp}?text=${message}`, '_blank');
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
      const merchantName =
        config.paymentMethods.pix.name || config.storeName || 'Doce Encanto';
      const merchantCity = config.paymentMethods.pix.city || 'Lages';
      const amount = getTotalPrice();
      const txid = `PEDIDO${Date.now()}`;

      const pixCode = `00020126${(26 + pixKey.length)
        .toString()
        .padStart(2, '0')}0014BR.GOV.BCB.PIX01${pixKey.length
        .toString()
        .padStart(2, '0')}${pixKey}520400005303986540${amount
        .toFixed(2)
        .length
        .toString()
        .padStart(2, '0')}${amount
        .toFixed(2)
        .replace('.', '')}5802BR59${merchantName.length
        .toString()
        .padStart(2, '0')}${merchantName}60${merchantCity.length
        .toString()
        .padStart(2, '0')}${merchantCity}62${(4 + txid.length)
        .toString()
        .padStart(2, '0')}05${txid.length
        .toString()
        .padStart(2, '0')}${txid}6304`;

      const qrCodeUrl = `https://gerarqrcodepix.com.br/api/v1?nome=${encodeURIComponent(
        merchantName
      )}&cidade=${encodeURIComponent(merchantCity)}&valor=${amount}&descricao=Pedido ${
        config.storeName
      }&txid=${txid}`;

      setPixData({ code: pixCode, qrCode: qrCodeUrl });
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

  const saveOrder = async (paymentMethod) => {
    try {
      const formattedItems = cartItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      }));

      const orderData = {
        customer: customerInfo,
        items: formattedItems,
        total: getTotalPrice(),
        paymentMethod,
        notes: customerInfo.notes
      };

      await orderAPI.createOrder(orderData);
      console.log('✅ Pedido salvo com sucesso!');
    } catch (error) {
      console.error('❌ Erro ao salvar pedido:', error);
    }
  };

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
      <h1 className="text-3xl font-bold text-primary mb-8 text-center">
        Finalizar Pedido
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Informações do Cliente */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Informações de Entrega
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  name="name"
                  value={customerInfo.name}
                  onChange={handleCustomerInfoChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={customerInfo.email}
                  onChange={handleCustomerInfoChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Telefone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={customerInfo.phone}
                  onChange={handleCustomerInfoChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-gray-700 mb-2">
                Endereço Completo *
              </label>
              <input
                type="text"
                name="address"
                value={customerInfo.address}
                onChange={handleCustomerInfoChange}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div className="mt-4">
              <label className="block text-gray-700 mb-2">Observações</label>
              <textarea
                name="notes"
                value={customerInfo.notes}
                onChange={handleCustomerInfoChange}
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Alguma observação sobre o pedido?"
              />
            </div>
          </div>

          {/* Formas de Pagamento */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Forma de Pagamento
            </h2>

            <div className="space-y-4">
              {config?.paymentMethods?.whatsapp?.enabled !== false && (
                <div
                  className={`border-2 rounded-lg p-4 cursor-pointer transition ${
                    activePayment === 'whatsapp'
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-gray-200'
                  }`}
                  onClick={() => setActivePayment('whatsapp')}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${
                        activePayment === 'whatsapp'
                          ? 'border-primary bg-primary'
                          : 'border-gray-300'
                      }`}
                    >
                      {activePayment === 'whatsapp' && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">
                        Pedido via WhatsApp
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Confirme seu pedido pelo WhatsApp
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {config?.paymentMethods?.pix?.enabled && (
                <div
                  className={`border-2 rounded-lg p-4 cursor-pointer transition ${
                    activePayment === 'pix'
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-gray-200'
                  }`}
                  onClick={() => setActivePayment('pix')}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${
                        activePayment === 'pix'
                          ? 'border-primary bg-primary'
                          : 'border-gray-300'
                      }`}
                    >
                      {activePayment === 'pix' && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">PIX</h3>
                      <p className="text-gray-600 text-sm">
                        Pague agora com PIX
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {config?.paymentMethods?.card?.enabled ? (
                <div
                  className={`border-2 rounded-lg p-4 cursor-pointer transition ${
                    activePayment === 'card'
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-gray-200'
                  }`}
                  onClick={() => setActivePayment('card')}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${
                        activePayment === 'card'
                          ? 'border-primary bg-primary'
                          : 'border-gray-300'
                      }`}
                    >
                      {activePayment === 'card' && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">
                        Cartão de Crédito
                      </h3>
                      <p className="text-gray-600 text-sm">Pague com cartão</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-gray-200 rounded-lg p-4 opacity-50">
                  <div className="flex items-center">
                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 mr-3" />
                    <div>
                      <h3 className="font-bold text-gray-800">
                        Cartão de Crédito
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Em breve disponível
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Área PIX */}
            {activePayment === 'pix' && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                {pixData.code ? (
                  <div className="text-center">
                    <p className="text-gray-700 mb-4">
                      Escaneie o QR Code ou copie o código PIX:
                    </p>
                    <div className="bg-white p-4 rounded mb-4">
                      <img
                        src={pixData.qrCode}
                        alt="QR Code PIX"
                        className="mx-auto w-48 h-48"
                      />
                    </div>
                    <div className="bg-white p-3 rounded flex justify-between items-center">
                      <code className="text-sm text-gray-600 break-all">
                        {pixData.code}
                      </code>
                      <button
                        onClick={copyPixCode}
                        className="ml-2 bg-primary text-white px-3 py-1 rounded text-sm hover:bg-opacity-90 transition"
                      >
                        Copiar
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      Após o pagamento, seu pedido será confirmado automaticamente.
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-gray-600">Gerando pagamento PIX...</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Resumo do Pedido */}
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Resumo do Pedido
            </h2>

            {/* Promoções Aplicadas */}
            {cartItems.some(item => item.appliedPromotion) && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <h3 className="font-bold text-yellow-800 mb-2">
                  Promoções Aplicadas
                </h3>
                {cartItems
                  .filter(item => item.appliedPromotion)
                  .map(item => (
                    <div key={item._id} className="text-sm text-yellow-700 mb-1">
                      <span className="font-medium">{item.name}:</span>{' '}
                      {item.appliedPromotion.title}
                    </div>
                  ))}
              </div>
            )}

            <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item._id} className="flex justify-between">
                  <div>
                    <span className="font-medium">{item.name}</span>
                    <span className="text-gray-600 text-sm block">
                      x{item.quantity}
                    </span>
                  </div>
                  <span className="font-medium">
                    R${' '}
                    {(item.price * item.quantity)
                      .toFixed(2)
                      .replace('.', ',')}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold">
                  R${' '}
                  {getTotalPrice().toFixed(2).replace('.', ',')}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Entrega</span>
                <span className="font-bold">Grátis</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
                <span>Total</span>
                <span className="text-primary">
                  R${' '}
                  {getTotalPrice().toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={
                loading ||
                !customerInfo.name ||
                !customerInfo.phone ||
                !customerInfo.address
              }
              className="w-full bg-primary text-white py-3 rounded-full mt-6 hover:bg-opacity-90 transition disabled:opacity-50"
            >
              {loading
                ? 'Processando...'
                : activePayment === 'whatsapp'
                ? 'Enviar Pedido via WhatsApp'
                : activePayment === 'pix'
                ? 'Gerar PIX'
                : 'Finalizar Pedido'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;