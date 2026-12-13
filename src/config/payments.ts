import type { PaymentMethod } from '../types';

/* Payment configuration. `demo: true` marks a simulated method with no real processor. */
export const paymentMethods: PaymentMethod[] = [
  {
    id: 'cod',
    label: 'Cash on delivery',
    description: 'Pay the courier when your order arrives. Available where configured.',
    enabled: true,
    demo: true,
  },
  {
    id: 'bank-transfer',
    label: 'Bank transfer',
    description: 'Transfer to the nursery account and share the receipt. Details are sent after checkout.',
    enabled: true,
    demo: true,
  },
  {
    id: 'card',
    label: 'Card payment',
    description: 'Card checkout requires a payment provider integration and is not active in this demo.',
    enabled: false,
    demo: true,
  },
];

export const checkoutNotice =
  'Demo checkout: no payment is processed and no real order is transmitted. Orders are stored locally so you can explore the customer and admin dashboards.';
