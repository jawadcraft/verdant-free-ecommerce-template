import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Order, OrderStatus } from '../types';
import { demoOrders } from '../data/demo';

interface OrderState {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateStatus: (id: string, status: OrderStatus) => void;
  advanceOrder: (id: string) => void;
  cancelOrder: (id: string) => void;
  requestReturn: (id: string) => void;
  resetOrders: () => void;
}

const statusFlow: OrderStatus[] = ['placed', 'processing', 'packed', 'dispatched', 'delivered'];

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: demoOrders,
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      updateStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === id
              ? {
                  ...o,
                  status,
                  timeline: o.timeline.map((entry) => {
                    const labels: Record<string, OrderStatus[]> = {
                      Placed: ['placed'],
                      Processing: ['processing'],
                      Packed: ['packed'],
                      Dispatched: ['dispatched'],
                      Delivered: ['delivered'],
                    };
                    const key = entry.label.split(' ')[0];
                    const needed = labels[key];
                    return needed && needed.includes(status) ? { ...entry, done: true, at: entry.at || new Date().toISOString() } : entry;
                  }),
                }
              : o,
          ),
        })),
      advanceOrder: (id) =>
        set((state) => ({
          orders: state.orders.map((o) => {
            if (o.id !== id) return o;
            const index = statusFlow.indexOf(o.status);
            const next = statusFlow[Math.min(index + 1, statusFlow.length - 1)] ?? o.status;
            return {
              ...o,
              status: next,
              timeline: o.timeline.map((entry, i) =>
                i <= Math.min(index + 1, statusFlow.length - 1) && !entry.done
                  ? { ...entry, done: true, at: new Date().toISOString() }
                  : entry,
              ),
            };
          }),
        })),
      cancelOrder: (id) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === id ? { ...o, status: 'cancelled' } : o)),
        })),
      requestReturn: (id) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === id ? { ...o, status: 'return-requested' } : o)),
        })),
      resetOrders: () => set({ orders: demoOrders }),
    }),
    { name: 'verdant:orders' },
  ),
);
