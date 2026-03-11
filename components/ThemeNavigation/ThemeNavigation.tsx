// components/ThemeNavigation/ThemeNavigation.tsx

'use client';

import css from './ThemeNavigation.module.css';

import { useThemeStore, type Theme } from '@/lib/store/themeStore';

const ThemeNavigation = () => {
  const theme = useThemeStore(state => state.theme);
  const setTheme = useThemeStore(state => state.setTheme);

  const handlerChangeTheme = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newTheme = event.target.value as Theme;
    setTheme(newTheme);
  };

  return (
    <>
      <select
        className={css.select}
        name="theme"
        value={theme}
        onChange={handlerChangeTheme}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </>
  );
};

export default ThemeNavigation;
