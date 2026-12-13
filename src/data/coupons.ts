import type { Coupon } from '../types';

export const seedCoupons: Coupon[] = [
  {
    id: 'cp-1',
    code: 'WELCOME10',
    description: '10% off your first order',
    type: 'percent',
    value: 10,
    minSubtotal: 2000,
    active: true,
    expiresAt: '2026-12-31',
  },
  {
    id: 'cp-2',
    code: 'GREEN15',
    description: '15% off orders over Rs. 5,000',
    type: 'percent',
    value: 15,
    minSubtotal: 5000,
    active: true,
  },
  {
    id: 'cp-3',
    code: 'MONSOON500',
    description: 'Rs. 500 off orders over Rs. 3,000',
    type: 'fixed',
    value: 500,
    minSubtotal: 3000,
    active: true,
  },
];
