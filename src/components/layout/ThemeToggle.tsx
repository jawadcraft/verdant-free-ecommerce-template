import { Monitor, Moon, Sun } from 'lucide-react';
import { useThemeStore } from '../../stores/useThemeStore';

export const ThemeToggle = ({ compact = false }: { compact?: boolean }) => {
  const { theme, cycleTheme } = useThemeStore();
  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor;
  const label = `Theme: ${theme}. Switch theme`;
  return (
    <button className="icon-btn" onClick={cycleTheme} aria-label={label} title={label}>
      <Icon size={18} strokeWidth={1.6} />
      {!compact && <span className="visually-hidden">{theme}</span>}
    </button>
  );
};
