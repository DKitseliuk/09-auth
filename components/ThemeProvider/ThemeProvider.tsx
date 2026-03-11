// components/ThemeProvider/ThemeProvider.tsx

'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/lib/store/themeStore';

type ThemeProviderProps = {
  children: React.ReactNode;
};

const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const theme = useThemeStore(state => state.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return children;
};

export default ThemeProvider;
