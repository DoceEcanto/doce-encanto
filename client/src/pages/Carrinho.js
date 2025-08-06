// client/src/pages/Carrinho.js

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Carrinho = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getSubtotal,
    getTotalDiscount,
    getTotalPrice,
    getTotalItems
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold text-pink-500 mb-6">Seu Carrinho</h1>
        <p className="text-gray-600 mb-8">Seu carrinho está vazio</p>
        <Link
          to="/cardapio"
          className="bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600 transition"
        >
          Ver Cardápio
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-pink-500 mb-8">
        Seu Carrinho ({getTotalItems()} itens)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Itens do Carrinho */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {cartItems.map(item => (
              <div
                key={item._id}
                className="border-b border-gray-200 last:border-b-0"
              >
                <div className="p-6 flex flex-col sm:flex-row">
                  <img
                    src={item.image || "https://via.placeholder.com/100"}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded"
                  />

                  <div className="sm:ml-6 mt-4 sm:mt-0 flex-1">
                    <h3 className="text-lg font-bold text-gray-800">
                      {item.name}
                    </h3>

                    <p className="text-gray-600 mt-1">
                      R$ {item.price.toFixed(2).replace('.', ',')} × {item.quantity} ={' '}
                      <span className="font-bold">
                        R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                      </span>
                    </p>

                    {item.discountAmount > 0 && (
                      <div className="mt-1">
                        <span className="text-red-600 text-sm">
                          Desconto: -R$ {item.discountAmount.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    )}

                    {item.discountAmount > 0 && (
                      <p className="text-primary font-bold mt-1">
                        Valor com desconto:{' '}
                        R$ {((item.price * item.quantity) - item.discountAmount)
                          .toFixed(2)
                          .replace('.', ',')}
                      </p>
                    )}

                    <div className="flex items-center mt-4">
                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.quantity - 1)
                        }
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                      >
                        -
                      </button>

                      <span className="mx-4 w-12 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.quantity + 1)
                        }
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="ml-6 text-red-500 hover:text-red-700"
                      >
                        Remover
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 sm:mt-0 sm:ml-6">
                    <p className="text-lg font-bold text-gray-800">
                      R$ {((item.price * item.quantity) - (item.discountAmount || 0))
                        .toFixed(2)
                        .replace('.', ',')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resumo do Pedido */}
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Resumo do Pedido
            </h2>

            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span className="font-bold">
                R$ {getSubtotal().toFixed(2).replace('.', ',')}
              </span>
            </div>

            {getTotalDiscount() > 0 && (
              <div className="flex justify-between mb-2">
                <span>Descontos</span>
                <span className="font-bold text-red-600">
                  - R$ {getTotalDiscount().toFixed(2).replace('.', ',')}
                </span>
              </div>
            )}

            <div className="flex justify-between mb-6">
              <span>Entrega</span>
              <span className="font-bold">Grátis</span>
            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary">
                R$ {getTotalPrice().toFixed(2).replace('.', ',')}
              </span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary text-white py-3 rounded-full mt-6 hover:bg-opacity-90 transition"
            >
              Finalizar Pedido
            </button>

            <Link
              to="/cardapio"
              className="block text-center text-primary mt-4 hover:text-opacity-80"
            >
              Continuar comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carrinho;