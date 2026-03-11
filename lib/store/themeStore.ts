import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

type ThemeDraftStore = {
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
};

const initialTheme: Theme = 'light';

const useThemeStore = create<ThemeDraftStore>()(
  persist(
    set => ({
      theme: initialTheme,
      setTheme: newTheme => set(() => ({ theme: newTheme })),
    }),
    {
      name: 'theme',
      partialize: state => ({ theme: state.theme }),
    }
  )
);

export { useThemeStore };
