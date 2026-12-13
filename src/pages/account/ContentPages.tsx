import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { Clock, Heart, LifeBuoy, Mail, Phone, Send, Star } from 'lucide-react';
import { useWishlistStore } from '../../stores/useListStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useReviewStore } from '../../stores/useReviewStore';
import { useAuthStore } from '../../stores/useAuthStore';
import { useSeo } from '../../hooks/useSeo';
import { reviewSchema, type ReviewValues } from '../../utils/validation';
import { Field, Input, Select, Textarea } from '../../components/ui/FormField';
import { EmptyState, StatusBadge } from '../../components/ui/Display';
import { ProductGrid } from '../../components/products/ProductCard';
import { AccountDemoNote, AccountSectionHead } from './AccountLayout';
import { formatDate, uid } from '../../utils/format';
import { toast } from '../../stores/useToastStore';

export const AccountWishlist = () => {
  const { productIds, clear } = useWishlistStore();
  const products = useCatalogStore((s) => s.products);
  const saved = productIds.map((id) => products.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  useSeo({ title: 'Wishlist | VERDANT', description: 'Plants and objects saved to your wishlist.' });

  return (
    <>
      <AccountSectionHead
        title="Wishlist"
        description="Saved in this browser until you decide."
        action={saved.length > 0 ? <button className="btn btn--ghost btn--sm" onClick={clear}>Clear</button> : undefined}
      />
      <AccountDemoNote />
      {saved.length ? (
        <ProductGrid products={saved} />
      ) : (
        <EmptyState
          icon={<Heart size={28} strokeWidth={1.2} />}
          title="No saved plants yet"
          description="Use the heart on any product to keep it here."
          action={<Link to="/shop" className="btn btn--primary btn--sm">Browse the nursery</Link>}
        />
      )}
    </>
  );
};

export const AccountReviews = () => {
  const reviews = useReviewStore((s) => s.reviews);
  const add = useReviewStore((s) => s.add);
  const products = useCatalogStore((s) => s.products);
  const customer = useAuthStore((s) => s.customer);
  useSeo({ title: 'Your Reviews | VERDANT', description: 'Read and submit product reviews.' });

  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm<ReviewValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { rating: 5, author: customer?.fullName ?? 'Demo Customer', title: '', body: '' },
  });
  const rating = watch('rating');

  const mine = reviews.filter((r) => r.author.toLowerCase().startsWith((customer?.fullName.split(' ')[0] ?? '').toLowerCase()));

  return (
    <>
      <AccountSectionHead title="Reviews" description="Honest notes help the next person choose." />
      <AccountDemoNote />
      <div className="account-grid-2">
        <section className="account-panel">
          <div className="account-panel__head"><h2>Your reviews</h2><span className="tiny muted">{mine.length}</span></div>
          <div className="account-panel__body stack gap-4">
            {mine.length === 0 && <p className="small muted">No reviews yet. Yours will appear here after moderation.</p>}
            {mine.map((review) => (
              <div key={review.id} className="stack gap-1" style={{ paddingBottom: 'var(--space-3)', borderBottom: '1px solid var(--line)' }}>
                <div className="row between gap-3">
                  <span className="row gap-1" style={{ color: 'var(--clay)' }}>
                    {Array.from({ length: review.rating }).map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
                  </span>
                  <StatusBadge status={review.status} />
                </div>
                <div className="small" style={{ fontWeight: 500 }}>{review.title}</div>
                <div className="tiny muted">{products.find((p) => p.id === review.productId)?.name ?? 'Product'} · {formatDate(review.createdAt)}</div>
                <p className="tiny muted">{review.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="account-panel">
          <div className="account-panel__head"><h2>Write a review</h2></div>
          <div className="account-panel__body">
            <form
              className="stack gap-4"
              onSubmit={handleSubmit((values) => {
                add({ id: uid('rev'), productId: values.productId ?? products[0].id, author: values.author, rating: values.rating, title: values.title, body: values.body, createdAt: new Date().toISOString(), status: 'pending' });
                toast('Review submitted', 'It will appear as pending until approved.', 'info');
                reset({ rating: 5, author: customer?.fullName ?? 'Demo Customer', title: '', body: '' });
              })}
              noValidate
            >
              <Field label="Product" htmlFor="review-product" error={errors.productId?.message as string | undefined}>
                <Select id="review-product" {...register('productId')}>
                  {products.slice(0, 20).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </Select>
              </Field>
              <div className="field">
                <span className="field__label">Rating</span>
                <div className="row gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setValue('rating', n, { shouldValidate: true })}
                      aria-label={`${n} star${n > 1 ? 's' : ''}`}
                      aria-pressed={rating === n}
                      style={{ color: n <= rating ? 'var(--clay)' : 'var(--line-strong)', padding: 4 }}
                    >
                      <Star size={22} fill={n <= rating ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
                {errors.rating && <span className="field__error">{errors.rating.message}</span>}
              </div>
              <Field label="Title" htmlFor="review-title" error={errors.title?.message}>
                <Input id="review-title" placeholder="A short summary" {...register('title')} />
              </Field>
              <Field label="Your review" htmlFor="review-body" error={errors.body?.message}>
                <Textarea id="review-body" rows={4} placeholder="How did it arrive? How is it growing?" {...register('body')} />
              </Field>
              <input type="hidden" {...register('author')} />
              <button className="btn btn--primary btn--sm" type="submit">Submit review</button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
};

export const AccountSupport = () => {
  const settings = useCatalogStore((s) => s.settings);
  useSeo({ title: 'Support | VERDANT', description: 'Get help with an order, a plant or your account.' });

  return (
    <>
      <AccountSectionHead title="Support" description="A human, usually near a plant." />
      <AccountDemoNote />
      <div className="account-grid-2">
        <section className="account-panel">
          <div className="account-panel__head"><h2>Reach the nursery</h2><LifeBuoy size={16} className="muted" /></div>
          <div className="account-panel__body stack gap-4">
            <a href={`mailto:${settings.supportEmail}`} className="row gap-3"><Mail size={17} className="muted" /> <span>{settings.supportEmail}</span></a>
            <a href={`tel:${settings.supportPhone.replace(/\s/g, '')}`} className="row gap-3"><Phone size={17} className="muted" /> <span>{settings.supportPhone}</span></a>
            <span className="row gap-3 small muted"><Clock size={17} /> Mon–Sat, 9:00–18:00 PKT</span>
            <div className="notice">
              <span>This is a demo. Messages below are recorded as a toast only and are not delivered.</span>
            </div>
          </div>
        </section>
        <section className="account-panel">
          <div className="account-panel__head"><h2>Quick help</h2></div>
          <div className="account-panel__body stack gap-3">
            {[
              ['Shipping & delivery', '/shipping'],
              ['Returns policy', '/returns'],
              ['Frequently asked questions', '/faq'],
              ['Order tracking', '/account/track-order'],
              ['Plant care guides', '/plant-care-guides'],
            ].map(([label, to]) => (
              <Link key={to} to={to} className="row between small" style={{ paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--line)' }}>
                {label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="account-panel" style={{ gridColumn: '1 / -1' }}>
          <div className="account-panel__head"><h2>Send a message</h2></div>
          <div className="account-panel__body">
            <form
              className="stack gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                toast('Message recorded', 'A real store would email you a reply.', 'info');
                (e.target as HTMLFormElement).reset();
              }}
            >
              <div className="form-grid">
                <Field label="Subject" htmlFor="support-subject"><Input id="support-subject" required /></Field>
                <Field label="Order reference (optional)" htmlFor="support-order"><Input id="support-order" placeholder="VD-2026-0912" /></Field>
                <Field label="Message" htmlFor="support-message" className="span-2"><Textarea id="support-message" rows={4} required /></Field>
              </div>
              <button className="btn btn--primary btn--sm" type="submit" style={{ alignSelf: 'flex-start' }}>Send <Send size={14} /></button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
};
