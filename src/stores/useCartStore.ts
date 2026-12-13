import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartState {
  lines: { productId: string; quantity: number }[];
  couponCode: string | null;
  shippingMethodId: string;
  add: (productId: string, quantity?: number) => void;
  remove: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  setCoupon: (code: string | null) => void;
  setShippingMethod: (id: string) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      couponCode: null,
      shippingMethodId: 'standard',
      add: (productId, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.productId === productId);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.productId === productId ? { ...l, quantity: l.quantity + quantity } : l,
              ),
            };
          }
          return { lines: [...state.lines, { productId, quantity }] };
        }),
      remove: (productId) =>
        set((state) => ({ lines: state.lines.filter((l) => l.productId !== productId) })),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          lines:
            quantity <= 0
              ? state.lines.filter((l) => l.productId !== productId)
              : state.lines.map((l) => (l.productId === productId ? { ...l, quantity } : l)),
        })),
      clear: () => set({ lines: [], couponCode: null }),
      setCoupon: (code) => set({ couponCode: code }),
      setShippingMethod: (id) => set({ shippingMethodId: id }),
    }),
    { name: 'verdant:cart' },
  ),
);

export const cartCount = (lines: { quantity: number }[]) =>
  lines.reduce((sum, line) => sum + line.quantity, 0);
