import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface PreferencesState {
  marketing: boolean;
  orderUpdates: boolean;
  wishlistAlerts: boolean;
  careReminders: boolean;
  toggle: (key: 'marketing' | 'orderUpdates' | 'wishlistAlerts' | 'careReminders') => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      marketing: false,
      orderUpdates: true,
      wishlistAlerts: true,
      careReminders: true,
      toggle: (key) => set((state) => ({ [key]: !state[key] }) as Pick<PreferencesState, typeof key>),
    }),
    { name: 'verdant:preferences' },
  ),
);
