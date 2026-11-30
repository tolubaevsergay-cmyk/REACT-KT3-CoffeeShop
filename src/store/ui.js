import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUIStore = create(
  persist(
    (set, get) => ({
      submitStatus: 'idle',

      setStatus: (status) => set({ submitStatus: status }),

      resetError: () => set({ submitStatus: 'idle' }),

      isButtonDisabled: () => get().submitStatus === 'loading',
    }),
    {
      name: 'ui-storage',
      version: 1,
      partialize: (state) => ({ submitStatus: state.submitStatus }),
      merge: (persistedState, currentState) => {
        const saved = persistedState || {};
        let submitStatus = saved.submitStatus;
        if (submitStatus === 'error' || submitStatus === 'loading') {
          submitStatus = 'idle';
        }
        return {
          ...currentState,
          ...saved,
          submitStatus: submitStatus || 'idle',
        };
      },
    }
  )
);