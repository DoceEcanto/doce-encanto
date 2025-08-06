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
  const [promotions, setPromotions] = useState([]);
  const [loadingPromotions, setLoadingPromotions] = useState(true);

  // Carregar promoções ativas ao iniciar
  useEffect(() => {
    loadActivePromotions();
  }, []);

  const loadActivePromotions = async () => {
    try {
      const response = await promotionAPI.getActivePromotions();
      setPromotions(response.data);
    } catch (err) {
      console.error('Erro ao carregar promoções:', err);
    } finally {
      setLoadingPromotions(false);
    }
  };

  // Aplica promoções e retorna itens com discountAmount e appliedPromotion
  const applyPromotionsToCart = (items) => {
    if (loadingPromotions || promotions.length === 0) return items;

    const now = new Date();
    return items.map(item => {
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

      let bestDiscount = 0;
      let bestPromotion = null;

      applicablePromotions.forEach(promo => {
        let discount = 0;
        switch (promo.type) {
          case 'percentage':
            discount = (item.price * (promo.discountValue / 100)) * item.quantity;
            break;
          case 'fixed':
            discount = promo.discountValue * item.quantity;
            break;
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

  // Calcular subtotal (valor original sem descontos)
  const getSubtotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  };

  // Calcular desconto total
  const getTotalDiscount = () => {
    const itemsWithPromotions = applyPromotionsToCart(cartItems);
    return itemsWithPromotions.reduce((total, item) => {
      return total + (item.discountAmount || 0);
    }, 0);
  };

  // Calcular total com descontos
  const getTotalPrice = () => {
    const subtotal = getSubtotal();
    const discount = getTotalDiscount();
    return subtotal - discount;
  };

  // Adicionar item ao carrinho (aplica promoções)
  const addToCart = (product) => {
    setCartItems(prevItems => {
      let updatedItems;
      const existing = prevItems.find(i => i._id === product._id);
      if (existing) {
        updatedItems = prevItems.map(i =>
          i._id === product._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        updatedItems = [...prevItems, { ...product, quantity: 1 }];
      }
      return applyPromotionsToCart(updatedItems);
    });
  };

  // Remover item do carrinho (aplica promoções)
  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      const updated = prevItems.filter(i => i._id !== productId);
      return applyPromotionsToCart(updated);
    });
  };

  // Atualizar quantidade (aplica promoções)
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems => {
      const updated = prevItems.map(i =>
        i._id === productId ? { ...i, quantity } : i
      );
      return applyPromotionsToCart(updated);
    });
  };

  // Quantidade total de itens
  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  // Limpar carrinho
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{
        cartItems: applyPromotionsToCart(cartItems),
        promotions,
        addToCart,
        removeFromCart,
        updateQuantity,
        getSubtotal,
        getTotalDiscount,
        getTotalPrice,
        getTotalItems,
        clearCart,
        loadActivePromotions
      }}
    >
      {children}
    </CartContext.Provider>
  );
};