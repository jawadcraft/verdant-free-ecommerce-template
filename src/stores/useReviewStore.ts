import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Review } from '../types';
import { demoReviews } from '../data/demo';

interface ReviewState {
  reviews: Review[];
  add: (review: Review) => void;
  setStatus: (id: string, status: Review['status']) => void;
  remove: (id: string) => void;
}

export const useReviewStore = create<ReviewState>()(
  persist(
    (set) => ({
      reviews: demoReviews,
      add: (review) => set((state) => ({ reviews: [review, ...state.reviews] })),
      setStatus: (id, status) =>
        set((state) => ({
          reviews: state.reviews.map((r) => (r.id === id ? { ...r, status } : r)),
        })),
      remove: (id) => set((state) => ({ reviews: state.reviews.filter((r) => r.id !== id) })),
    }),
    { name: 'verdant:reviews' },
  ),
);
