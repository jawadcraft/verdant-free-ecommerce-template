import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Address } from '../types';
import { demoAddresses } from '../data/demo';
import { uid } from '../utils/format';

interface AddressState {
  addresses: Address[];
  add: (address: Omit<Address, 'id'>) => void;
  update: (id: string, patch: Partial<Address>) => void;
  remove: (id: string) => void;
  setDefault: (id: string) => void;
}

export const useAddressStore = create<AddressState>()(
  persist(
    (set) => ({
      addresses: demoAddresses,
      add: (address) =>
        set((state) => ({
          addresses: [
            ...state.addresses.map((a) => (address.isDefault ? { ...a, isDefault: false } : a)),
            { ...address, id: uid('addr') },
          ],
        })),
      update: (id, patch) =>
        set((state) => ({
          addresses: state.addresses.map((a) => {
            if (a.id === id) return { ...a, ...patch };
            return patch.isDefault ? { ...a, isDefault: false } : a;
          }),
        })),
      remove: (id) => set((state) => ({ addresses: state.addresses.filter((a) => a.id !== id) })),
      setDefault: (id) =>
        set((state) => ({ addresses: state.addresses.map((a) => ({ ...a, isDefault: a.id === id })) })),
    }),
    { name: 'verdant:addresses' },
  ),
);
