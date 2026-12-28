'use client';

import { createContext, useContext, useCallback, useRef, useState, useEffect } from 'react';
import type { Order, OrderStatus } from '@/domain/types';
import { generateOrderNumber } from '@/domain/order';
import { readDemoStorage, writeDemoStorage } from '@/features/account/storage';

interface OrderContextValue {
  orders: Order[];
  addOrder: (
    input: Omit<Order, 'orderNumber' | 'createdAt'> & { status?: OrderStatus },
  ) => Order;
  getUserOrders: (userId: string) => Order[];
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  // Hidrasi aman: baca storage melalui inisialisasi lambang useState, tidak pakai setState di dalam effect.
  const [orders, setOrders] = useState<Order[]>(() =>
    readDemoStorage<Order[]>('orders', []),
  );
  const ordersRef = useRef<Order[]>([]);

  useEffect(() => {
    ordersRef.current = orders;
    writeDemoStorage('orders', orders);
  }, [orders]);

  const addOrder = useCallback(
    (
      input: Omit<Order, 'orderNumber' | 'createdAt'> & { status?: OrderStatus },
    ) => {
      // Idempotensi: mencegah duplikasi transaksi order untuk user + produk yang sama setelah reload.
      const existing = ordersRef.current.find(
        (o) => o.userId === input.userId && o.productId === input.productId,
      );
      if (existing) return existing;

      const order: Order = {
        ...input,
        orderNumber: generateOrderNumber(),
        status: input.status ?? 'paid',
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => {
        const next = [...prev, order];
        ordersRef.current = next;
        return next;
      });
      return order;
    },
    [],
  );

  const getUserOrders = useCallback(
    (userId: string) => orders.filter((o) => o.userId === userId),
    [orders],
  );

  return (
    <OrderContext.Provider value={{ orders, addOrder, getUserOrders }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('OrderProvider missing');
  return ctx;
}
