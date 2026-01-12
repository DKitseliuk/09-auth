// @lib/store/authStore.ts

import { create } from 'zustand';
import { User } from '@/types/user';

type AuthStore = {
  isAuthenticated: boolean;
  user: User | null;
  setUser: (user: User) => void;
  clearIsAuthenticated: () => void;
};

const useAuthStore = create<AuthStore>()(set => ({
  isAuthenticated: false,
  user: null,
  setUser: (user: User) => {
    set(() => ({ isAuthenticated: true, user }));
  },
  clearIsAuthenticated: () => {
    set(() => ({ isAuthenticated: false, user: null }));
  },
}));

export { useAuthStore };
