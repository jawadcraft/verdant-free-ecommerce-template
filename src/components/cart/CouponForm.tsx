import { useState } from 'react';
import { X } from 'lucide-react';
import { useCartStore } from '../../stores/useCartStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { formatPrice } from '../../utils/format';

export const CouponForm = ({ subtotal }: { subtotal: number }) => {
  const coupons = useCatalogStore((s) => s.coupons);
  const { couponCode, setCoupon } = useCartStore();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const applied = coupons.find((c) => c.code === couponCode);

  const apply = () => {
    const coupon = coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase() && c.active);
    if (!coupon) {
      setError('That code is not recognised or is inactive.');
      return;
    }
    if (subtotal < coupon.minSubtotal) {
      setError(`This code needs a minimum order of ${formatPrice(coupon.minSubtotal)}.`);
      return;
    }
    setCoupon(coupon.code);
    setError('');
    setCode('');
  };

  if (applied) {
    return (
      <div className="coupon-applied">
        <span><strong>{applied.code}</strong> · {applied.description}</span>
        <button onClick={() => setCoupon(null)} aria-label="Remove coupon"><X size={14} /></button>
      </div>
    );
  }

  return (
    <div className="stack gap-2">
      <div className="coupon-form">
        <label htmlFor="coupon-code" className="visually-hidden">Coupon code</label>
        <input
          id="coupon-code"
          className="input"
          placeholder="Coupon code"
          value={code}
          autoComplete="off"
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              apply();
            }
          }}
        />
        <button className="btn btn--outline btn--sm" type="button" onClick={apply}>Apply</button>
      </div>
      {error && <span className="field__error" role="alert">{error}</span>}
      <span className="tiny muted">Demo codes: WELCOME10 · GREEN15 · MONSOON500</span>
    </div>
  );
};
