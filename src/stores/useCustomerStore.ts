import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Customer } from '../types';
import { demoCustomers } from '../data/demo';

interface CustomerState {
  customers: Customer[];
  blockedIds: string[];
  toggleBlocked: (id: string) => void;
  remove: (id: string) => void;
}

export const useCustomerStore = create<CustomerState>()(
  persist(
    (set) => ({
      customers: demoCustomers,
      blockedIds: [],
      toggleBlocked: (id) =>
        set((state) => ({
          blockedIds: state.blockedIds.includes(id)
            ? state.blockedIds.filter((c) => c !== id)
            : [...state.blockedIds, id],
        })),
      remove: (id) => set((state) => ({ customers: state.customers.filter((c) => c.id !== id) })),
    }),
    { name: 'verdant:customers' },
  ),
);
