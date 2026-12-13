import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Leaf, Lock, Save } from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useSeo } from '../../hooks/useSeo';
import { AdminPageHeader } from './AdminLayout';
import { ConfirmDialog } from '../../components/ui/Modal';
import { toast } from '../../stores/useToastStore';
import { imageGeneration } from '../../config/imageGeneration';
import { paymentMethods } from '../../config/payments';

export const AdminSettings = () => {
  const { settings, updateSettings, resetCatalog } = useCatalogStore();
  const [draft, setDraft] = useState(settings);
  const [resetOpen, setResetOpen] = useState(false);
  useSeo({ title: 'Settings · Admin | VERDANT', description: 'Store configuration.' });

  const field = (key: keyof typeof draft, label: string, type: 'text' | 'number' | 'email' = 'text', span2 = false) => (
    <div className={`field${span2 ? ' span-2' : ''}`}>
      <label className="field__label" htmlFor={`set-${key}`}>{label}</label>
      <input
        id={`set-${key}`}
        className="input"
        type={type}
        value={String(draft[key] ?? '')}
        onChange={(e) => setDraft({ ...draft, [key]: type === 'number' ? Number(e.target.value) : e.target.value })}
      />
    </div>
  );

  const save = () => {
    updateSettings(draft);
    toast('Settings saved', 'The storefront updates immediately.');
  };

  return (
    <>
      <AdminPageHeader title="Settings" description="Business configuration kept out of components." actions={<button className="btn btn--primary btn--sm" onClick={save}><Save size={14} /> Save changes</button>} />

      <div className="admin-form">
        <section className="admin-form__section">
          <h2>Brand</h2>
          <div className="form-grid">
            {field('brandName', 'Brand name')}
            {field('tagline', 'Tagline')}
            {field('announcement', 'Header announcement', 'text', true)}
          </div>
        </section>

        <section className="admin-form__section">
          <h2>Contact</h2>
          <div className="form-grid">
            {field('supportEmail', 'Support email', 'email')}
            {field('supportPhone', 'Phone')}
            {field('whatsapp', 'WhatsApp')}
            {field('address', 'Address')}
            {field('instagram', 'Instagram URL')}
            {field('facebook', 'Facebook URL')}
            {field('pinterest', 'Pinterest URL')}
          </div>
        </section>

        <section className="admin-form__section">
          <h2>Commerce</h2>
          <div className="form-grid">
            {field('freeShippingThreshold', 'Free shipping threshold (PKR)', 'number')}
            {field('livePlantDelivery', 'Live-plant delivery coverage', 'text')}
            <div className="field">
              <span className="field__label">Currency</span>
              <input className="input" value="PKR · Rs." readOnly aria-readonly="true" />
            </div>
            <div className="field">
              <span className="field__label">Timezone</span>
              <input className="input" value={settings.timezone} readOnly aria-readonly="true" />
            </div>
            <div className="field span-2">
              <span className="field__label">Payment options</span>
              <div className="stack gap-2">
                {paymentMethods.map((m) => (
                  <div className="row between gap-3 small" key={m.id} style={{ paddingBlock: 'var(--space-2)', borderBottom: '1px solid var(--line)' }}>
                    <span>{m.label} <span className="tiny muted">· {m.description}</span></span>
                    <span className={`badge ${m.enabled ? 'badge--success' : 'badge--muted'}`}>{m.enabled ? 'Configured' : 'Needs provider'}</span>
                  </div>
                ))}
                <label className="switch" style={{ marginTop: 'var(--space-2)' }}>
                  <input type="checkbox" checked={draft.codEnabled} onChange={(e) => setDraft({ ...draft, codEnabled: e.target.checked })} />
                  <span className="switch__track" aria-hidden="true" />
                  <span>Cash on delivery enabled</span>
                </label>
              </div>
            </div>
          </div>
        </section>

        <section className="admin-form__section">
          <h2>Integrations</h2>
          <div className="stack gap-3">
            <div className="row between gap-3 wrap">
              <div>
                <div className="small row gap-2"><Leaf size={15} /> Image generation · OpenRouter</div>
                <div className="tiny muted">Model: {imageGeneration.modelId} · Key: server env {imageGeneration.apiKeyEnvVar}</div>
              </div>
              <span className="badge badge--warning">Server-side only</span>
            </div>
            <div className="row between gap-3 wrap">
              <div>
                <div className="small row gap-2"><Lock size={15} /> Payments</div>
                <div className="tiny muted">No payment provider is connected. Card checkout stays disabled.</div>
              </div>
              <span className="badge badge--muted">Not connected</span>
            </div>
            <div className="row between gap-3 wrap">
              <div>
                <div className="small">Email & SMS</div>
                <div className="tiny muted">No provider configured; order messages are demo-only.</div>
              </div>
              <span className="badge badge--muted">Not connected</span>
            </div>
          </div>
        </section>

        <section className="admin-form__section" style={{ borderColor: 'color-mix(in srgb, var(--danger) 30%, var(--line))' }}>
          <h2>Danger zone</h2>
          <div className="row between gap-3 wrap">
            <div>
              <div className="small">Reset the entire demo</div>
              <div className="tiny muted">Restores the seeded catalog, orders, reviews, coupons and settings in this browser.</div>
            </div>
            <button className="btn btn--danger btn--sm" onClick={() => setResetOpen(true)}>Reset demo data</button>
          </div>
          <p className="tiny muted">Account preferences, cart and wishlist are separate; clear them in Account → Settings.</p>
        </section>

        <div className="admin-form__actions">
          <button className="btn btn--primary" onClick={save}><Save size={14} /> Save changes</button>
          <button className="btn btn--ghost" onClick={() => setDraft(settings)}>Discard</button>
          <Link to="/" className="btn btn--ghost" style={{ marginLeft: 'auto' }}>View storefront <ExternalLink size={13} /></Link>
        </div>
      </div>

      <ConfirmDialog
        open={resetOpen}
        title="Reset catalog and demo data?"
        message="This restores the original catalog, orders, reviews and settings. Any admin edits made in this browser will be lost."
        confirmLabel="Reset demo"
        onClose={() => setResetOpen(false)}
        onConfirm={() => { resetCatalog(); toast('Demo catalog reset', 'Reload to see every store restored.', 'info'); }}
      />
    </>
  );
};

export const AdminLogin = () => {
  const adminAuthenticated = useAuthStore((s) => s.adminAuthenticated);
  const adminSignIn = useAuthStore((s) => s.adminSignIn);
  const navigate = useNavigate();
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  useSeo({ title: 'Admin Entry | VERDANT', description: 'Simulated admin authentication for the demo console.' });

  if (adminAuthenticated) return <Navigate to="/admin" replace />;

  return (
    <div className="admin-login">
      <form
        className="admin-login__card"
        onSubmit={(e) => {
          e.preventDefault();
          if (passcode.trim().toLowerCase() === 'verdant') {
            adminSignIn();
            navigate('/admin');
          } else {
            setError('That passcode is not right. Demo passcode: verdant');
          }
        }}
      >
        <div className="admin-login__brand">Verdant</div>
        <div className="admin-login__sub">Nursery console · Demo access</div>
        <div className="notice notice--demo" style={{ marginTop: 'var(--space-2)' }}>
          <span>
            This is simulated frontend authentication, not real security. Production admin access requires server-side
            sessions and role checks.
          </span>
        </div>
        <div className="field">
          <label className="field__label" htmlFor="admin-passcode">Admin passcode</label>
          <input
            id="admin-passcode"
            className="input"
            type="password"
            value={passcode}
            onChange={(e) => { setPasscode(e.target.value); setError(''); }}
            placeholder="Enter demo passcode"
            autoComplete="off"
            aria-invalid={Boolean(error)}
          />
          {error ? <span className="field__error" role="alert">{error}</span> : <span className="field__hint">Hint: the demo passcode is “verdant”.</span>}
        </div>
        <button className="btn btn--primary btn--block" type="submit">Enter console</button>
        <Link to="/" className="btn btn--ghost btn--block btn--sm"><ArrowLeft size={13} /> Back to storefront</Link>
      </form>
    </div>
  );
};
