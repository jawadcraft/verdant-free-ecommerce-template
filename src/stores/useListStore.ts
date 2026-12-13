import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/* Wishlist, comparison and recently viewed are persisted lists of product ids. */

interface WishlistState {
  productIds: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggle: (id) =>
        set((state) => ({
          productIds: state.productIds.includes(id)
            ? state.productIds.filter((p) => p !== id)
            : [id, ...state.productIds],
        })),
      has: (id) => get().productIds.includes(id),
      clear: () => set({ productIds: [] }),
    }),
    { name: 'verdant:wishlist' },
  ),
);

interface CompareState {
  productIds: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
  remove: (id: string) => void;
  clear: () => void;
}

export const COMPARE_LIMIT = 4;

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggle: (id) =>
        set((state) => {
          if (state.productIds.includes(id)) {
            return { productIds: state.productIds.filter((p) => p !== id) };
          }
          if (state.productIds.length >= COMPARE_LIMIT) return state;
          return { productIds: [...state.productIds, id] };
        }),
      has: (id) => get().productIds.includes(id),
      remove: (id) => set((state) => ({ productIds: state.productIds.filter((p) => p !== id) })),
      clear: () => set({ productIds: [] }),
    }),
    { name: 'verdant:compare' },
  ),
);

interface RecentState {
  productIds: string[];
  push: (id: string) => void;
  clear: () => void;
}

export const useRecentStore = create<RecentState>()(
  persist(
    (set) => ({
      productIds: [],
      push: (id) =>
        set((state) => ({
          productIds: [id, ...state.productIds.filter((p) => p !== id)].slice(0, 8),
        })),
      clear: () => set({ productIds: [] }),
    }),
    { name: 'verdant:recently-viewed' },
  ),
);
