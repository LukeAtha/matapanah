'use client';

import { createContext, useContext, useCallback, useState, useEffect } from 'react';
import { readDemoStorage, writeDemoStorage } from '@/features/account/storage';

export type CartItem = {
  productId: string;
  slug: string;
  size?: string;
  quantity: number;
};

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, size: string | undefined, quantity: number) => void;
  removeItem: (productId: string, size: string | undefined) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() =>
    readDemoStorage<CartItem[]>('cart', []),
  );

  useEffect(() => {
    writeDemoStorage('cart', items);
  }, [items]);

  const addItem = useCallback((incoming: CartItem) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (it) => it.productId === incoming.productId && (it.size ?? '') === (incoming.size ?? ''),
      );
      if (idx === -1) return [...prev, incoming];
      return prev.map((it, i) =>
        i === idx ? { ...it, quantity: it.quantity + incoming.quantity } : it,
      );
    });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, size: string | undefined, quantity: number) => {
      setItems((prev) =>
        prev
          .map((it) =>
            it.productId === productId && (it.size ?? '') === (size ?? '')
              ? { ...it, quantity: Math.max(0, quantity) }
              : it,
          )
          .filter((it) => it.quantity > 0),
      );
    },
    [],
  );

  const removeItem = useCallback((productId: string, size: string | undefined) => {
    setItems((prev) =>
      prev.filter((it) => !(it.productId === productId && (it.size ?? '') === (size ?? ''))),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, it) => sum + it.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, totalItems, addItem, updateQuantity, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('CartProvider missing');
  return ctx;
}
