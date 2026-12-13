import type { ShippingMethod } from '../types';

/* Delivery rules are demo values and centrally editable. */
export const shippingMethods: ShippingMethod[] = [
  {
    id: 'standard',
    label: 'Standard delivery',
    description: 'Carefully boxed, delivered in 3–5 working days.',
    price: 350,
    eta: '3–5 working days',
    enabled: true,
  },
  {
    id: 'express',
    label: 'Express delivery',
    description: 'Priority dispatch for plants and gifts in 1–2 working days.',
    price: 650,
    eta: '1–2 working days',
    enabled: true,
  },
  {
    id: 'nursery-pickup',
    label: 'Nursery pickup',
    description: 'Collect from our Islamabad nursery studio by appointment.',
    price: 0,
    eta: 'Ready in 24 hours',
    enabled: true,
  },
];

export const shippingPolicy = {
  freeShippingThreshold: 8000,
  coverage: 'Islamabad, Rawalpindi, Lahore and Karachi (demo coverage).',
  livePlantNotes: [
    'Living plants travel in ventilated boxes with moisture-retaining wrap around the root zone.',
    'Fragile pots are cushioned separately and may ship in a second parcel.',
    'We avoid dispatching live plants during extreme heat or public holidays where possible.',
  ],
  restrictions: [
    'Cash on delivery may be limited for high-value orders until confirmed by phone.',
    'Large trees and oversized planters are available for nursery pickup only.',
    'Live-plant delivery outside the listed cities is not yet confirmed.',
  ],
  packaging:
    'Each plant is inspected, watered appropriately before packing, and labelled with its botanical name and a simple care card.',
};

export const estimateShipping = (subtotal: number, methodId: string): number => {
  const method = shippingMethods.find((m) => m.id === methodId);
  if (!method || !method.enabled) return 0;
  if (method.id === 'standard' && subtotal >= shippingPolicy.freeShippingThreshold) return 0;
  return method.price;
};
