import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      isAuth: false,
      user: null,
      login: (user = { name: 'Гость' }) => set({ isAuth: true, user }),
      logout: () => set({ isAuth: false, user: null }),
    }),
    { name: 'auth-storage' }
  )
);
