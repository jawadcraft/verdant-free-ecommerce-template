import type { ReactNode } from 'react';
import { resolveTheme, useThemeStore } from '../../stores/useThemeStore';

export const useChartPalette = () => {
  const theme = useThemeStore((s) => s.theme);
  const dark = resolveTheme(theme) === 'dark';
  return dark
    ? {
        series: ['#C9D96B', '#9CB08F', '#D9CDBB', '#D08A6C', '#557A5C'],
        grid: '#26382C',
        axis: '#A3B09F',
        tooltipBg: '#14221A',
        tooltipBorder: '#2C3E31',
        tooltipText: '#EDEFDF',
      }
    : {
        series: ['#16352A', '#557A5C', '#A9B99B', '#C9D96B', '#A9563C'],
        grid: '#E1DDCC',
        axis: '#58645A',
        tooltipBg: '#FFFDF7',
        tooltipBorder: '#D9D4C2',
        tooltipText: '#18221B',
      };
};

export const chartTooltipStyle = (palette: ReturnType<typeof useChartPalette>) => ({
  background: palette.tooltipBg,
  border: `1px solid ${palette.tooltipBorder}`,
  borderRadius: 6,
  color: palette.tooltipText,
  fontSize: 12,
  boxShadow: '0 8px 24px rgba(0,0,0,.12)',
});

export const StatCard = ({
  label,
  value,
  meta,
  icon,
  trend,
}: {
  label: string;
  value: string;
  meta?: string;
  icon?: ReactNode;
  trend?: number;
}) => (
  <div className="stat-card">
    <div className="stat-card__top">
      <span className="stat-card__label">{label}</span>
      {icon}
    </div>
    <div className="stat-card__value">{value}</div>
    <div className="stat-card__meta">
      {typeof trend === 'number' && (
        <span className={`stat-card__delta${trend >= 0 ? ' stat-card__delta--up' : ''}`}>
          {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}%
        </span>
      )}
      {meta && <span className="stat-card__delta">{meta}</span>}
    </div>
  </div>
);

export const ChartBox = ({
  title,
  meta,
  legend,
  children,
  action,
}: {
  title: string;
  meta?: string;
  legend?: { label: string; color: string }[];
  children: ReactNode;
  action?: ReactNode;
}) => (
  <div className="chart-box">
    <div className="chart-box__head">
      <div>
        <h2 className="chart-box__title">{title}</h2>
        {meta && <span className="chart-box__meta">{meta}</span>}
      </div>
      {action}
    </div>
    {legend && (
      <div className="chart-legend" style={{ marginBottom: 'var(--space-3)' }}>
        {legend.map((l) => (
          <span key={l.label}><i style={{ background: l.color }} /> {l.label}</span>
        ))}
      </div>
    )}
    {children}
  </div>
);
