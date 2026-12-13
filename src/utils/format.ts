import { site } from '../config/site';

/** Format a PKR amount the same way everywhere: `Rs. 4,200`. */
export const formatPrice = (value: number, withDecimals = false): string => {
  const formatted = new Intl.NumberFormat('en-PK', {
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  }).format(value);
  return `${site.currency.symbol} ${formatted}`;
};

export const formatPhone = (value: string): string => {
  const digits = value.replace(/\D/g, '');
  if (digits.startsWith('92') && digits.length === 12) {
    return `+92 ${digits.slice(2, 5)} ${digits.slice(5)}`;
  }
  return value;
};

export const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat('en-PK', {
    dateStyle: 'medium',
    timeZone: site.timezone,
  }).format(new Date(iso));

export const formatDateTime = (iso: string): string =>
  new Intl.DateTimeFormat('en-PK', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: site.timezone,
  }).format(new Date(iso));

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/['’"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const cn = (...classes: (string | false | null | undefined)[]): string =>
  classes.filter(Boolean).join(' ');

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export const uid = (prefix = 'id'): string =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export const orderReference = (): string =>
  `VD-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

export const initials = (name: string): string =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

export const truncate = (value: string, length = 120): string =>
  value.length > length ? `${value.slice(0, length).trimEnd()}…` : value;

export const average = (values: number[]): number =>
  values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;

export const lightLabel: Record<string, string> = {
  low: 'Low light',
  medium: 'Medium light',
  'bright-indirect': 'Bright indirect',
  'full-sun': 'Full sun',
};

export const waterLabel: Record<string, string> = {
  low: 'Low water',
  moderate: 'Moderate water',
  frequent: 'Frequent water',
};

export const difficultyLabel: Record<string, string> = {
  easy: 'Easy care',
  moderate: 'Moderate care',
  expert: 'Expert care',
};

export const placementLabel: Record<string, string> = {
  indoor: 'Indoors',
  outdoor: 'Outdoors',
  both: 'Indoors or outdoors',
};
