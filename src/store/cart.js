import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';
import { useAuthStore } from './auth';

export const useCartStore = create(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        items: [],
        addItem: (product) =>
          set((state) => {
            const existing = state.items.find((item) => item.id === product.id);
            if (existing) {
              return {
                items: state.items.map((item) =>
                  item.id === product.id
                    ? { ...item, qty: item.qty + 1 }
                    : item
                ),
              };
            }
            return {
              items: [
                ...state.items,
                { ...product, qty: 1, size: 'M' }, 
              ],
            };
          }),

        removeItem: (id) =>
          set((state) => ({
            items: state.items.filter((item) => item.id !== id),
          })),

        setQty: (id, qty) =>
          set((state) => ({
            items: state.items.map((item) =>
              item.id === id ? { ...item, qty: Math.max(1, qty) } : item
            ),
          })),

        clear: () => set({ items: [] }),

        getFinalTotal: () => {
          const { items } = get();
          const total = items.reduce(
            (sum, item) => sum + item.price * item.qty,
            0
          );
          const { isAuth } = useAuthStore.getState();
          return isAuth ? total * 0.9 : total;
        },
      }),
      {
        name: 'cart-storage',
        version: 2,
        partialize: (state) => ({ items: state.items }),
        migrate: (persistedState, version) => {
          if (!persistedState || !persistedState.items) {
            return { items: [] };
          }
          if (version === 1) {
            return {
              ...persistedState,
              items: persistedState.items.map((item) => ({
                ...item,
                size: item.size || 'M',
              })),
            };
          }
          return persistedState;
        },
      }
    )
  )
);