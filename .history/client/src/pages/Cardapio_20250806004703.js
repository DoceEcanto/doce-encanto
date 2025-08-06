// client/src/pages/Cardapio.js

import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import { useCart } from '../contexts/CartContext'; // ← Adicionar esta linha

const Cardapio = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart, promotions } = useCart(); // ← useCart no início da função

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAllProducts();
      setProducts(response.data);
      setLoading(false);
      // Aqui você pode verificar promoções ativas caso queira sinalizar algo globalmente
    } catch (err) {
      console.error(err);
      setError('Erro ao carregar produtos');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="text-2xl text-pink-500">Carregando cardápio...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="text-2xl text-red-500">{error}</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-pink-500 mb-8 text-center">
        Nosso Cardápio
      </h1>

      {products.length === 0 ? (
        <div className="text-center text-gray-600">
          Nenhum produto cadastrado ainda.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const now = new Date();
            const hasPromo = promotions?.some(promo => {
              if (new Date(promo.startDate) > now || new Date(promo.endDate) < now) {
                return false;
              }
              switch (promo.appliesTo) {
                case 'all':
                  return true;
                case 'category':
                  return promo.categories.includes(product.category);
                case 'specific':
                  return promo.productIds.includes(product._id);
                default:
                  return false;
              }
            });

            return (
              <div
                key={product._id}
                className="relative bg-white rounded-lg shadow-md overflow-hidden"
              >
                {product.isFeatured && (
                  <span className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded">
                    DESTAQUE
                  </span>
                )}
                {hasPromo && (
                  <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    PROMOÇÃO
                  </span>
                )}
                <img
                  src={product.image || 'https://via.placeholder.com/300x200'}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mt-2">{product.description}</p>

                  {product.ingredients?.length > 0 && (
                    <div className="mt-2">
                      <span className="text-sm text-gray-500">
                        Ingredientes: {product.ingredients.join(', ')}
                      </span>
                    </div>
                  )}

                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-lg font-bold text-pink-500">
                      R$ {product.price.toFixed(2).replace('.', ',')}
                    </span>
                    <button
                      onClick={() => addToCart(product)} // ← Botão atualizado
                      className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition"
                    >
                      Adicionar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Cardapio;