import type { Coupon, Product } from '../types';
import { estimateShipping } from '../config/shipping';

export interface CartLineDetail {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export interface CartTotals {
  items: CartLineDetail[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  coupon?: Coupon;
}

interface TotalsInput {
  lines: { productId: string; quantity: number }[];
  products: Product[];
  coupons: Coupon[];
  couponCode: string | null;
  shippingMethodId: string;
}

export const computeCartTotals = ({ lines, products, coupons, couponCode, shippingMethodId }: TotalsInput): CartTotals => {
  const items: CartLineDetail[] = lines
    .map((line) => {
      const product = products.find((p) => p.id === line.productId);
      if (!product) return null;
      return { product, quantity: line.quantity, lineTotal: product.price * line.quantity };
    })
    .filter((item): item is CartLineDetail => item !== null);

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const coupon = coupons.find((c) => c.code === couponCode && c.active);
  let discount = 0;
  if (coupon && subtotal >= coupon.minSubtotal) {
    discount = coupon.type === 'percent' ? Math.round((subtotal * coupon.value) / 100) : coupon.value;
  }
  discount = Math.min(discount, subtotal);
  const shipping = items.length ? estimateShipping(subtotal, shippingMethodId) : 0;
  const total = Math.max(0, subtotal - discount) + shipping;

  return { items, subtotal, discount, shipping, total, coupon };
};
