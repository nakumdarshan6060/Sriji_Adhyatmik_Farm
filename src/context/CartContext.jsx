import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/helpers';
import { useAuth } from './AuthContext';
import { persistOrders, getStoredOrders } from '../services/api';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user, updateUser } = useAuth();

  const [cart, setCart] = useState(() => {
    if (user?.cart) return user.cart;
    return readStorage(STORAGE_KEYS.cart, []);
  });

  useEffect(() => {
    if (user) {
      setCart(user.cart || []);
    } else {
      setCart(readStorage(STORAGE_KEYS.cart, []));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email]);

  useEffect(() => {
    if (user) {
      updateUser(user.email, { cart });
    } else {
      writeStorage(STORAGE_KEYS.cart, cart);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  const value = useMemo(
    () => ({
      items: cart,
      totalItems: cartCount,
      addToCart: (product) => {
        setCart((currentCart) => {
          const existingItem = currentCart.find((item) => item.id === product.id);

          if (existingItem) {
            return currentCart.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
            );
          }

          return [...currentCart, { ...product, quantity: 1 }];
        });
      },
      updateQuantity: (productId, quantity) => {
        setCart((currentCart) =>
          currentCart
            .map((item) => (item.id === productId ? { ...item, quantity } : item))
            .filter((item) => item.quantity > 0),
        );
      },
      removeFromCart: (productId) => {
        setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
      },
      clearCart: () => setCart([]),
      checkout: () => {
        if (!user) return false;
        if (cart.length === 0) return false;

        const newOrder = {
          id: Date.now().toString(),
          userId: user.email,
          userName: user.name,
          date: new Date().toISOString(),
          items: [...cart],
          total: cart.reduce((total, item) => total + item.price * item.quantity, 0),
        };

        const existingOrders = user.orders || [];
        updateUser(user.email, { orders: [...existingOrders, newOrder] });
        
        // Save to global orders via API file
        const allGlobalOrders = getStoredOrders() || [];
        persistOrders([...allGlobalOrders, newOrder]);
        
        setCart([]);
        return true;
      },
    }),
    [cart, cartCount, user, updateUser],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
