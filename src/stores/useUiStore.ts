import { create } from 'zustand';

interface UiState {
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  quickViewId: string | null;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setQuickView: (id: string | null) => void;
  closeAll: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  quickViewId: null,
  setCartOpen: (open) => set({ cartOpen: open }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setMenuOpen: (open) => set({ menuOpen: open }),
  setQuickView: (id) => set({ quickViewId: id }),
  closeAll: () => set({ cartOpen: false, searchOpen: false, menuOpen: false, quickViewId: null }),
}));
