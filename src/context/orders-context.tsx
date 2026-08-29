import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import type { CartItem, Order } from '@/types/shop';

type OrdersContextValue = {
  orders: Order[];
  placeOrder: (items: CartItem[], total: number) => Order;
};

const OrdersContext = createContext<OrdersContextValue | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  const placeOrder = useCallback((items: CartItem[], total: number) => {
    const order: Order = {
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      items,
      total,
      placedAt: new Date().toISOString(),
      status: 'processing',
    };
    setOrders((current) => [order, ...current]);
    return order;
  }, []);

  const value = useMemo(() => ({ orders, placeOrder }), [orders, placeOrder]);

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }
  return context;
}
