import { create } from 'zustand';
import type { ToastMessage } from '../types';
import { uid } from '../utils/format';

interface ToastState {
  toasts: ToastMessage[];
  push: (toast: Omit<ToastMessage, 'id'>) => void;
  dismiss: (id: string) => void;
}

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],
  push: (toast) => {
    const id = uid('toast');
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    window.setTimeout(() => get().dismiss(id), 3800);
  },
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

export const toast = (title: string, description?: string, tone: ToastMessage['tone'] = 'success') =>
  useToastStore.getState().push({ title, description, tone });
