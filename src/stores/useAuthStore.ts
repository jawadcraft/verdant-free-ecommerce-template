import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { demoCustomer } from '../data/demo';

interface Profile {
  fullName: string;
  email: string;
  phone: string;
}

interface AuthState {
  customer: Profile | null;
  adminAuthenticated: boolean;
  signedInAt: string | null;
  signIn: (email: string, fullName?: string) => void;
  signOut: () => void;
  updateProfile: (patch: Partial<Profile>) => void;
  adminSignIn: () => void;
  adminSignOut: () => void;
}

/* Simulated authentication only. No password is ever stored. A real backend
   would issue a secure session cookie or token outside localStorage. */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      customer: {
        fullName: demoCustomer.fullName,
        email: demoCustomer.email,
        phone: demoCustomer.phone,
      },
      adminAuthenticated: false,
      signedInAt: '2026-12-01T09:00:00.000Z',
      signIn: (email, fullName) =>
        set({
          customer: { fullName: fullName || 'Demo Customer', email, phone: '+92 300 1234567' },
          signedInAt: new Date().toISOString(),
        }),
      signOut: () => set({ customer: null, signedInAt: null }),
      updateProfile: (patch) =>
        set((state) =>
          state.customer ? { customer: { ...state.customer, ...patch } } : state,
        ),
      adminSignIn: () => set({ adminAuthenticated: true }),
      adminSignOut: () => set({ adminAuthenticated: false }),
    }),
    { name: 'verdant:auth' },
  ),
);
