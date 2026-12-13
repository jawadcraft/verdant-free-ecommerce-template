import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, CheckCircle2, Info, Lock } from 'lucide-react';
import { useCartStore } from '../../stores/useCartStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useOrderStore } from '../../stores/useOrderStore';
import { useAuthStore } from '../../stores/useAuthStore';
import { computeCartTotals } from '../../utils/cart';
import { formatPrice, orderReference } from '../../utils/format';
import { checkoutSchema, type CheckoutValues } from '../../utils/validation';
import { pakistaniCities } from '../../config/site';
import { paymentMethods, checkoutNotice } from '../../config/payments';
import { shippingMethods } from '../../config/shipping';
import { demoAddresses } from '../../data/demo';
import { useSeo } from '../../hooks/useSeo';
import { Breadcrumbs, SmartImage } from '../../components/ui/Display';
import { CouponForm } from '../../components/cart/CouponForm';
import { Field, Input, Select, Textarea, CheckField } from '../../components/ui/FormField';
import { toast } from '../../stores/useToastStore';

const Checkout = () => {
  const navigate = useNavigate();
  const { lines, couponCode, shippingMethodId, clear } = useCartStore();
  const products = useCatalogStore((s) => s.products);
  const coupons = useCatalogStore((s) => s.coupons);
  const settings = useCatalogStore((s) => s.settings);
  const addOrder = useOrderStore((s) => s.addOrder);
  const customer = useAuthStore((s) => s.customer);
  const address = demoAddresses[0];

  useSeo({
    title: 'Checkout | VERDANT',
    description: 'Complete your VERDANT order. Demo checkout with no real payment processing.',
    canonicalPath: '/checkout',
  });

  const enabledPayments = paymentMethods.filter((m) => m.enabled && (m.id !== 'cod' || settings.codEnabled));
  const enabledShipping = shippingMethods.filter((m) => m.enabled);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: customer?.fullName ?? address.fullName,
      email: customer?.email ?? 'ayesha@example.com',
      phone: customer?.phone ?? address.phone,
      city: address.city,
      area: address.area,
      street: address.street,
      building: address.building ?? '',
      postalCode: address.postalCode ?? '',
      instructions: '',
      shippingMethod: shippingMethodId,
      paymentMethod: enabledPayments[0]?.id ?? 'cod',
      notes: '',
      agree: false,
    },
  });

  const shippingMethod = watch('shippingMethod');
  const totals = computeCartTotals({ lines, products, coupons, couponCode, shippingMethodId: shippingMethod });

  const onSubmit = (values: CheckoutValues) => {
    if (totals.items.length === 0) return;
    const shipping = enabledShipping.find((m) => m.id === values.shippingMethod);
    const payment = enabledPayments.find((m) => m.id === values.paymentMethod);
    const now = new Date().toISOString();
    const id = `ord-${Date.now().toString(36)}`;
    addOrder({
      id,
      reference: orderReference(),
      createdAt: now,
      status: 'placed',
      items: totals.items.map(({ product, quantity }) => ({
        productId: product.id,
        name: product.name,
        image: product.images[0]?.src ?? '',
        price: product.price,
        quantity,
      })),
      customerId: 'cust-demo',
      customerName: values.fullName,
      email: values.email,
      phone: values.phone,
      address: {
        label: 'Delivery',
        fullName: values.fullName,
        phone: values.phone,
        city: values.city,
        area: values.area,
        street: values.street,
        building: values.building,
        postalCode: values.postalCode,
        instructions: values.instructions,
      },
      shippingMethodId: values.shippingMethod,
      shippingMethodLabel: shipping?.label ?? 'Standard delivery',
      paymentMethodId: values.paymentMethod,
      paymentMethodLabel: payment?.label ?? 'Cash on delivery',
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      discount: totals.discount,
      total: totals.total,
      couponCode: totals.coupon?.code,
      notes: values.notes,
      timeline: [
        { label: 'Order placed', at: now, done: true },
        { label: 'Processing', at: '', done: false },
        { label: 'Packed', at: '', done: false },
        { label: 'Dispatched', at: '', done: false },
        { label: 'Delivered', at: '', done: false },
      ],
    });
    clear();
    toast('Order placed', 'Your demo order has been created.');
    navigate(`/order-confirmation/${id}`);
  };

  if (totals.items.length === 0) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add a plant or two before checking out.</p>
          <Link to="/shop" className="btn btn--primary">Shop the collection</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="page-hero container" style={{ paddingBottom: 'var(--space-4)' }}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
        <div className="row between wrap gap-4" style={{ marginTop: 'var(--space-4)' }}>
          <h1 className="page-hero__title">Checkout</h1>
          <span className="demo-note"><Lock size={12} /> Demo checkout · no payment taken</span>
        </div>
      </section>

      <div className="container">
        <div className="notice notice--demo" style={{ marginBottom: 'var(--space-6)' }}>
          <Info size={17} style={{ flex: 'none', marginTop: 2 }} />
          <span>{checkoutNotice}</span>
        </div>

        <form className="checkout-layout" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="checkout-form">
            <section className="checkout-block">
              <div className="checkout-block__head">
                <span className="checkout-block__index">01</span>
                <h2 className="checkout-block__title">Contact</h2>
              </div>
              <div className="form-grid">
                <Field label="Full name" htmlFor="fullName" error={errors.fullName?.message}>
                  <Input id="fullName" autoComplete="name" {...register('fullName')} aria-invalid={Boolean(errors.fullName)} />
                </Field>
                <Field label="Phone (Pakistan)" htmlFor="phone" error={errors.phone?.message} hint="e.g. 0300 1234567 or +92 300 1234567">
                  <Input id="phone" inputMode="tel" autoComplete="tel" placeholder="+92 300 1234567" {...register('phone')} aria-invalid={Boolean(errors.phone)} />
                </Field>
                <Field label="Email" htmlFor="email" error={errors.email?.message} className="span-2">
                  <Input id="email" type="email" autoComplete="email" {...register('email')} aria-invalid={Boolean(errors.email)} />
                </Field>
              </div>
            </section>

            <section className="checkout-block">
              <div className="checkout-block__head">
                <span className="checkout-block__index">02</span>
                <h2 className="checkout-block__title">Delivery address</h2>
              </div>
              <div className="form-grid">
                <Field label="City" htmlFor="city" error={errors.city?.message}>
                  <Select id="city" {...register('city')} aria-invalid={Boolean(errors.city)}>
                    <option value="">Choose a city</option>
                    {pakistaniCities.map((city) => <option key={city} value={city}>{city}</option>)}
                  </Select>
                </Field>
                <Field label="Area / sector" htmlFor="area" error={errors.area?.message}>
                  <Input id="area" placeholder="e.g. F-7/2" {...register('area')} aria-invalid={Boolean(errors.area)} />
                </Field>
                <Field label="Street address" htmlFor="street" error={errors.street?.message} className="span-2">
                  <Input id="street" autoComplete="street-address" {...register('street')} aria-invalid={Boolean(errors.street)} />
                </Field>
                <Field label="Building / apartment (optional)" htmlFor="building">
                  <Input id="building" {...register('building')} />
                </Field>
                <Field label="Postal code (optional)" htmlFor="postalCode">
                  <Input id="postalCode" inputMode="numeric" {...register('postalCode')} />
                </Field>
                <Field label="Delivery instructions (optional)" htmlFor="instructions" className="span-2" error={errors.instructions?.message}>
                  <Textarea id="instructions" rows={2} placeholder="Gate code, landmark, safe place…" {...register('instructions')} />
                </Field>
              </div>
            </section>

            <section className="checkout-block">
              <div className="checkout-block__head">
                <span className="checkout-block__index">03</span>
                <h2 className="checkout-block__title">Delivery method</h2>
              </div>
              <div className="stack gap-3">
                {enabledShipping.map((method) => (
                  <label className="option-card" key={method.id}>
                    <input type="radio" value={method.id} {...register('shippingMethod')} />
                    <span style={{ flex: 1 }}>
                      <span className="option-card__label">
                        <span>{method.label}</span>
                        <span className="option-card__price">{method.price === 0 ? 'Free' : formatPrice(method.price)}</span>
                      </span>
                      <span className="option-card__desc">{method.description} · {method.eta}</span>
                    </span>
                  </label>
                ))}
              </div>
              {errors.shippingMethod && <span className="field__error">{errors.shippingMethod.message}</span>}
            </section>

            <section className="checkout-block">
              <div className="checkout-block__head">
                <span className="checkout-block__index">04</span>
                <h2 className="checkout-block__title">Payment</h2>
              </div>
              <div className="stack gap-3">
                {enabledPayments.map((method) => (
                  <label className="option-card" key={method.id}>
                    <input type="radio" value={method.id} {...register('paymentMethod')} />
                    <span style={{ flex: 1 }}>
                      <span className="option-card__label"><span>{method.label}</span>{method.demo && <span className="badge badge--muted">Demo</span>}</span>
                      <span className="option-card__desc">{method.description}</span>
                    </span>
                  </label>
                ))}
              </div>
              {errors.paymentMethod && <span className="field__error">{errors.paymentMethod.message}</span>}
              <Field label="Order notes (optional)" htmlFor="notes">
                <Textarea id="notes" rows={2} placeholder="Anything we should know about delivering living plants?" {...register('notes')} />
              </Field>
            </section>

            <CheckField
              label={<>I understand this is a demonstration order and no payment will be processed. I agree to the <Link to="/terms" style={{ textDecoration: 'underline' }}>terms</Link>.</>}
              {...register('agree')}
            />
            {errors.agree && <span className="field__error">{errors.agree.message}</span>}

            <button className="btn btn--primary btn--lg" type="submit" disabled={isSubmitting}>
              Place demo order <ArrowRight size={16} />
            </button>
          </div>

          <aside className="checkout-summary" aria-label="Order summary">
            <div className="checkout-summary__head">
              <h2 className="panel__title">Your order</h2>
              <Link to="/cart" className="tiny muted" style={{ textDecoration: 'underline' }}>Edit cart</Link>
            </div>
            <div className="checkout-summary__items">
              {totals.items.map(({ product, quantity, lineTotal }) => (
                <div className="checkout-item" key={product.id}>
                  <SmartImage src={product.images[0]?.src ?? ''} alt={product.images[0]?.alt ?? product.name} />
                  <div style={{ flex: 1 }}>
                    <div className="checkout-item__name">{product.name}</div>
                    <div className="checkout-item__meta">Qty {quantity}</div>
                  </div>
                  <span className="small">{formatPrice(lineTotal)}</span>
                </div>
              ))}
            </div>
            <div className="checkout-summary__foot">
              <CouponForm subtotal={totals.subtotal} />
              <div className="summary-rows">
                <div className="summary-row"><span>Subtotal</span><span>{formatPrice(totals.subtotal)}</span></div>
                {totals.discount > 0 && <div className="summary-row" style={{ color: 'var(--success)' }}><span>Discount</span><span>− {formatPrice(totals.discount)}</span></div>}
                <div className="summary-row"><span>Delivery</span><span>{totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)}</span></div>
                <div className="summary-row summary-row--total"><span>Total</span><span>{formatPrice(totals.total)}</span></div>
              </div>
              <p className="tiny muted row gap-2"><CheckCircle2 size={13} /> Order stored locally for this demo.</p>
            </div>
          </aside>
        </form>
      </div>
      <div style={{ paddingBottom: 'var(--space-10)' }} />
    </>
  );
};

export default Checkout;
