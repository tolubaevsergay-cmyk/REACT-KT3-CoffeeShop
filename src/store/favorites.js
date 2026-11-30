import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      ids: [],

      toggleFavorite: (id) =>
        set((state) => {
          const isFav = state.ids.includes(id);
          return {
            ids: isFav
              ? state.ids.filter((favId) => favId !== id)
              : [...state.ids, id],
          };
        }),

      isFavorite: (id) => get().ids.includes(id),
    }),
    { name: 'favorites-storage' }
  )
);