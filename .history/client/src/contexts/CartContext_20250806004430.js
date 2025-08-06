// client/src/contexts/CartContext.js

import React, { createContext, useState, useEffect, useContext } from 'react';
import { promotionAPI } from '../services/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [promotions, setPromotions] = useState([]);               // ← Nova linha
  const [loadingPromotions, setLoadingPromotions] = useState(true); // ← Nova linha

  // Carregar promoções ativas ao iniciar
  useEffect(() => {
    loadActivePromotions();
  }, []);

  const loadActivePromotions = async () => {
    try {
      const response = await promotionAPI.getActivePromotions();
      setPromotions(response.data);
      setLoadingPromotions(false);
    } catch (err) {
      console.error('Erro ao carregar promoções:', err);
      setLoadingPromotions(false);
    }
  };

  // Função para aplicar promoções aos itens do carrinho
  const applyPromotionsToCart = (items) => {
    if (loadingPromotions || promotions.length === 0) return items;

    return items.map(item => {
      // Encontrar promoções aplicáveis para este produto
      const now = new Date();
      const applicablePromotions = promotions.filter(promo => {
        if (new Date(promo.startDate) > now || new Date(promo.endDate) < now) {
          return false;
        }

        switch (promo.appliesTo) {
          case 'all':
            return true;
          case 'category':
            return promo.categories.includes(item.category);
          case 'specific':
            return promo.productIds.includes(item._id);
          default:
            return false;
        }
      });

      // Aplicar a melhor promoção (maior valor de desconto)
      let bestDiscount = 0;
      let bestPromotion = null;

      applicablePromotions.forEach(promo => {
        let discount = 0;
        switch (promo.type) {
          case 'percentage':
            discount = (item.price * promo.discountValue / 100) * item.quantity;
            break;
          case 'fixed':
            discount = promo.discountValue * item.quantity;
            break;
          // buyXgetY e freeShipping são tratados de forma diferente
          default:
            discount = 0;
        }

        if (discount > bestDiscount) {
          bestDiscount = discount;
          bestPromotion = promo;
        }
      });

      return {
        ...item,
        appliedPromotion: bestPromotion,
        discountAmount: bestDiscount
      };
    });
  };

  // Adicionar item ao carrinho (com promoções)
  const addToCart = (product) => {
    setCartItems(prevItems => {
      let updatedItems;
      const existingItem = prevItems.find(item => item._id === product._id);

      if (existingItem) {
        updatedItems = prevItems.map(item =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedItems = [...prevItems, { ...product, quantity: 1 }];
      }

      return applyPromotionsToCart(updatedItems);
    });
  };

  // Remover item do carrinho (com promoções)
  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.filter(item => item._id !== productId);
      return applyPromotionsToCart(updatedItems);
    });
  };

  // Atualizar quantidade (com promoções)
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item =>
        item._id === productId ? { ...item, quantity } : item
      );
      return applyPromotionsToCart(updatedItems);
    });
  };

  // Calcular total com descontos
  const getTotalPrice = () => {
    const itemsWithPromotions = applyPromotionsToCart(cartItems);
    return itemsWithPromotions.reduce((total, item) => {
      const itemTotal = item.price * item.quantity;
      const discount   = item.discountAmount || 0;
      return total + itemTotal - discount;
    }, 0);
  };

  // Calcular desconto total
  const getTotalDiscount = () => {
    const itemsWithPromotions = applyPromotionsToCart(cartItems);
    return itemsWithPromotions.reduce((total, item) => {
      return total + (item.discountAmount || 0);
    }, 0);
  };

  // Quantidade total de itens
  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  // Limpar carrinho
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems: applyPromotionsToCart(cartItems),
        promotions,
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotalPrice,
        getTotalDiscount,
        getTotalItems,
        clearCart,
        loadActivePromotions
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
