import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreditCard, MapPin, Pencil, Plus, RotateCcw, ShieldCheck, Trash2 } from 'lucide-react';
import { useAddressStore } from '../../stores/useAddressStore';
import { useOrderStore } from '../../stores/useOrderStore';
import { useSeo } from '../../hooks/useSeo';
import { addressSchema, type AddressValues } from '../../utils/validation';
import { pakistaniCities } from '../../config/site';
import { paymentMethods } from '../../config/payments';
import { formatDate, formatPrice } from '../../utils/format';
import { Field, Input, Select, Textarea, CheckField } from '../../components/ui/FormField';
import { Modal, ConfirmDialog } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/Display';
import { AccountDemoNote, AccountSectionHead } from './AccountLayout';
import { toast } from '../../stores/useToastStore';
import type { Address } from '../../types';

const emptyAddress: AddressValues = {
  label: 'Home',
  fullName: '',
  phone: '',
  city: '',
  area: '',
  street: '',
  building: '',
  postalCode: '',
  instructions: '',
  isDefault: false,
};

export const AccountAddresses = () => {
  const { addresses, add, update, remove, setDefault } = useAddressStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);
  const [deleting, setDeleting] = useState<Address | null>(null);

  useSeo({ title: 'Addresses | VERDANT', description: 'Manage delivery addresses for your VERDANT account.' });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: emptyAddress,
  });

  const openNew = () => {
    setEditing(null);
    reset(emptyAddress);
    setOpen(true);
  };

  const openEdit = (address: Address) => {
    setEditing(address);
    reset(address);
    setOpen(true);
  };

  const onSubmit = (values: AddressValues) => {
    if (editing) {
      update(editing.id, values);
      toast('Address updated', values.label);
    } else {
      add(values);
      toast('Address added', values.label);
    }
    setOpen(false);
  };

  return (
    <>
      <AccountSectionHead
        title="Addresses"
        description="Delivery addresses for this demo account."
        action={<button className="btn btn--primary btn--sm" onClick={openNew}><Plus size={14} /> Add address</button>}
      />
      <AccountDemoNote />
      <div className="address-grid">
        {addresses.map((address) => (
          <div className={`address-card${address.isDefault ? ' address-card--default' : ''}`} key={address.id}>
            <div className="address-card__label">
              <MapPin size={13} /> {address.label}
              {address.isDefault && <span className="badge badge--success">Default</span>}
            </div>
            <strong>{address.fullName}</strong>
            <span className="muted">{address.building ? `${address.building}, ` : ''}{address.street}</span>
            <span className="muted">{address.area}, {address.city} {address.postalCode}</span>
            <span className="muted">{address.phone}</span>
            {address.instructions && <span className="tiny muted">“{address.instructions}”</span>}
            <div className="address-card__actions">
              <button onClick={() => openEdit(address)} className="row gap-1"><Pencil size={12} /> Edit</button>
              {!address.isDefault && <button onClick={() => { setDefault(address.id); toast('Default address changed', address.label, 'info'); }}>Set default</button>}
              <button onClick={() => setDeleting(address)} className="row gap-1" style={{ marginLeft: 'auto' }}><Trash2 size={12} /> Delete</button>
            </div>
          </div>
        ))}
        <button className="address-card" style={{ alignItems: 'center', justifyContent: 'center', minHeight: 180, borderStyle: 'dashed', cursor: 'pointer' }} onClick={openNew}>
          <Plus size={22} className="muted" />
          <span className="small muted">Add a new address</span>
        </button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit address' : 'New address'}>
        <form onSubmit={handleSubmit(onSubmit)} className="stack gap-4" noValidate>
          <div className="form-grid">
            <Field label="Label" htmlFor="addr-label" error={errors.label?.message}>
              <Input id="addr-label" placeholder="Home, Studio…" {...register('label')} />
            </Field>
            <Field label="Full name" htmlFor="addr-name" error={errors.fullName?.message}>
              <Input id="addr-name" {...register('fullName')} />
            </Field>
            <Field label="Phone" htmlFor="addr-phone" error={errors.phone?.message} hint="Pakistani mobile number">
              <Input id="addr-phone" placeholder="+92 300 1234567" {...register('phone')} />
            </Field>
            <Field label="City" htmlFor="addr-city" error={errors.city?.message}>
              <Select id="addr-city" {...register('city')}>
                <option value="">Choose city</option>
                {pakistaniCities.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </Field>
            <Field label="Area / sector" htmlFor="addr-area" error={errors.area?.message}>
              <Input id="addr-area" {...register('area')} />
            </Field>
            <Field label="Street address" htmlFor="addr-street" error={errors.street?.message}>
              <Input id="addr-street" {...register('street')} />
            </Field>
            <Field label="Building / apartment" htmlFor="addr-building">
              <Input id="addr-building" {...register('building')} />
            </Field>
            <Field label="Postal code" htmlFor="addr-postal">
              <Input id="addr-postal" {...register('postalCode')} />
            </Field>
            <Field label="Delivery instructions" htmlFor="addr-instructions" className="span-2">
              <Textarea id="addr-instructions" rows={2} {...register('instructions')} />
            </Field>
          </div>
          <CheckField label="Make this my default delivery address" {...register('isDefault')} />
          <div className="row gap-3" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn--ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn--primary">{editing ? 'Save changes' : 'Add address'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete this address?"
        message={deleting ? `${deleting.label} · ${deleting.street}, ${deleting.city}` : ''}
        confirmLabel="Delete"
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            remove(deleting.id);
            toast('Address removed', deleting.label, 'info');
          }
        }}
      />
    </>
  );
};

export const AccountPaymentMethods = () => {
  const [open, setOpen] = useState(false);
  useSeo({ title: 'Payment Methods | VERDANT', description: 'Configured payment options and saved methods.' });

  return (
    <>
      <AccountSectionHead
        title="Payment methods"
        description="What is configured for this storefront."
        action={<button className="btn btn--outline btn--sm" onClick={() => setOpen(true)}><Plus size={14} /> Add method</button>}
      />
      <AccountDemoNote />
      <div className="account-panel">
        <div className="account-panel__head"><h2>Available at checkout</h2><span className="badge badge--muted">Demo</span></div>
        <div className="account-panel__body">
          {paymentMethods.map((method) => (
            <div className="payment-method" key={method.id}>
              <span className="payment-method__icon">{method.id === 'cod' ? <MapPin size={18} /> : <CreditCard size={18} />}</span>
              <div className="payment-method__body">
                <div className="payment-method__label">{method.label}</div>
                <div className="payment-method__meta">{method.description}</div>
              </div>
              <span className={`badge ${method.enabled ? 'badge--success' : 'badge--muted'}`}>{method.enabled ? 'Available' : 'Not active'}</span>
            </div>
          ))}
          <div className="notice" style={{ marginTop: 'var(--space-4)' }}>
            <ShieldCheck size={17} style={{ flex: 'none', marginTop: 2 }} />
            <span>
              No card numbers, CVV codes or payment credentials are stored anywhere in this demo. Card checkout requires
              a real payment provider and server-side confirmation.
            </span>
          </div>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add a payment method">
        <div className="stack gap-4">
          <p className="small muted">
            Card entry is intentionally disabled: this demo has no payment provider integration and must never collect
            card details in the browser. A production store would redirect to a tokenised provider flow.
          </p>
          <div className="notice notice--warning">
            <span>For now, use Cash on delivery or Bank transfer at checkout, where the business has enabled them.</span>
          </div>
          <button className="btn btn--outline" onClick={() => setOpen(false)}>Understood</button>
        </div>
      </Modal>
    </>
  );
};

export const AccountReturns = () => {
  const orders = useOrderStore((s) => s.orders);
  const requestReturn = useOrderStore((s) => s.requestReturn);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const delivered = orders.filter((o) => o.customerId === 'cust-demo' && o.status === 'delivered');
  const requested = orders.filter((o) => o.customerId === 'cust-demo' && o.status === 'return-requested');

  useSeo({ title: 'Returns | VERDANT', description: 'Request a return for an eligible VERDANT demo order.' });

  return (
    <>
      <AccountSectionHead title="Returns" description="Start a demo return request for a delivered order." action={<Link to="/returns" className="btn btn--outline btn--sm">Read policy</Link>} />
      <AccountDemoNote />
      <div className="account-panel" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="account-panel__head"><h2>Eligible orders</h2></div>
        <div className="account-panel__body stack gap-3">
          {delivered.length === 0 && <p className="small muted">No delivered orders yet. Returns open after delivery.</p>}
          {delivered.map((order) => (
            <div className="row between wrap gap-3" key={order.id} style={{ paddingBottom: 'var(--space-3)', borderBottom: '1px solid var(--line)' }}>
              <div>
                <div className="small">{order.reference}</div>
                <div className="tiny muted">{formatDate(order.createdAt)} · {formatPrice(order.total)}</div>
              </div>
              <div className="row gap-2">
                <StatusBadge status={order.status} />
                <button className="btn btn--outline btn--sm" onClick={() => setConfirmId(order.id)}><RotateCcw size={14} /> Request return</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="account-panel">
        <div className="account-panel__head"><h2>Return requests</h2></div>
        <div className="account-panel__body stack gap-3">
          {requested.length === 0 && <p className="small muted">No open return requests.</p>}
          {requested.map((order) => (
            <div className="row between wrap gap-3" key={order.id}>
              <div>
                <div className="small">{order.reference}</div>
                <div className="tiny muted">Requested · awaiting review (demo)</div>
              </div>
              <StatusBadge status={order.status} />
            </div>
          ))}
        </div>
      </div>
      <ConfirmDialog
        open={Boolean(confirmId)}
        title="Request this return?"
        message="In production, photos and a reason would be reviewed before approval. This demo records the request locally."
        confirmLabel="Request return"
        onClose={() => setConfirmId(null)}
        onConfirm={() => {
          if (confirmId) {
            requestReturn(confirmId);
            toast('Return requested', 'Saved to your account', 'info');
          }
        }}
      />
    </>
  );
};
