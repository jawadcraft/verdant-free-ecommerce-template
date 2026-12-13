import { useEffect } from 'react';
import { resolveTheme, useThemeStore } from '../../stores/useThemeStore';

/** Applies the chosen theme to <html> and follows the OS when set to system. */
export const ThemeManager = () => {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = resolveTheme(theme);
    };
    apply();
    if (theme !== 'system') return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    mql.addEventListener('change', apply);
    return () => mql.removeEventListener('change', apply);
  }, [theme]);

  return null;
};
