import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type LocalStorageState = {
  token: string;
  setToken: (newToken: string) => void; // Changed to setToken
  getToken: () => string;
};

export const useLocalStorage = create<LocalStorageState>()(
  persist(
    (set, get) => ({
      token: '',
      setToken: (newToken: string) => set({ token: newToken }), // Changed to setToken
      getToken: () => get().token,
    }),
    {
      name: 'token',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Export the store instance for non-hook usage
export const localStorageStore = useLocalStorage;