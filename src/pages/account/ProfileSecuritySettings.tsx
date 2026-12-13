import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bell, Laptop, Lock, Monitor, Moon, ShieldCheck, Sun, Trash2 } from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { usePreferencesStore } from '../../stores/usePreferencesStore';
import { useThemeStore } from '../../stores/useThemeStore';
import { useSeo } from '../../hooks/useSeo';
import { Field, Input } from '../../components/ui/FormField';
import { ConfirmDialog } from '../../components/ui/Modal';
import { AccountDemoNote, AccountSectionHead } from './AccountLayout';
import { toast } from '../../stores/useToastStore';
import { demoCustomer } from '../../data/demo';
import { formatDate, initials } from '../../utils/format';

const profileSchema = z.object({
  fullName: z.string().min(2, 'Enter your full name'),
  email: z.email('Enter a valid email'),
  phone: z.string().regex(/^(\+92[\s-]?|0)?3\d{2}[\s-]?\d{7}$/, 'Use a Pakistani mobile number'),
});
type ProfileValues = z.infer<typeof profileSchema>;

export const AccountProfile = () => {
  const { customer, updateProfile } = useAuthStore();
  useSeo({ title: 'Profile | VERDANT', description: 'Manage your VERDANT account profile.' });

  const { register, handleSubmit, formState: { errors } } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: customer?.fullName ?? '',
      email: customer?.email ?? '',
      phone: customer?.phone ?? '',
    },
  });

  return (
    <>
      <AccountSectionHead title="Profile" description="How we address you and where receipts would go." />
      <AccountDemoNote />
      <div className="account-panel" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="account-panel__body row gap-4 wrap">
          <span className="quote__avatar" style={{ width: 58, height: 58, fontSize: 'var(--text-md)' }} aria-hidden="true">{initials(customer?.fullName ?? 'V')}</span>
          <div>
            <div className="serif" style={{ fontSize: 'var(--text-xl)' }}>{customer?.fullName}</div>
            <div className="tiny muted">Member since {formatDate(demoCustomer.joinedAt)} · {demoCustomer.tier} tier</div>
          </div>
          <span className="tag tag--sage" style={{ marginLeft: 'auto' }}>Demo profile</span>
        </div>
      </div>
      <form
        className="profile-form"
        onSubmit={handleSubmit((values) => {
          updateProfile(values);
          toast('Profile saved', 'Updated in this browser');
        })}
        noValidate
      >
        <div className="form-grid">
          <Field label="Full name" htmlFor="profile-name" error={errors.fullName?.message} className="span-2">
            <Input id="profile-name" {...register('fullName')} />
          </Field>
          <Field label="Email" htmlFor="profile-email" error={errors.email?.message}>
            <Input id="profile-email" type="email" {...register('email')} />
          </Field>
          <Field label="Phone" htmlFor="profile-phone" error={errors.phone?.message}>
            <Input id="profile-phone" placeholder="+92 300 1234567" {...register('phone')} />
          </Field>
        </div>
        <p className="tiny muted">A production store would verify a changed email before applying it.</p>
        <div className="row gap-3">
          <button className="btn btn--primary" type="submit">Save profile</button>
          <button className="btn btn--ghost" type="reset">Discard changes</button>
        </div>
      </form>
    </>
  );
};

const passwordSchema = z
  .object({
    current: z.string().min(6, 'Enter your current password'),
    next: z.string().min(8, 'Use at least 8 characters'),
    confirm: z.string(),
  })
  .refine((d) => d.next === d.confirm, { path: ['confirm'], message: 'Passwords do not match' });
type PasswordValues = z.infer<typeof passwordSchema>;

export const AccountSecurity = () => {
  const signOut = useAuthStore((s) => s.signOut);
  const navigate = useNavigate();
  useSeo({ title: 'Security | VERDANT', description: 'Password and session settings for your account.' });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
  });

  return (
    <>
      <AccountSectionHead title="Security" description="Sessions, passwords and account safety." />
      <AccountDemoNote />
      <div className="account-grid-2">
        <section className="account-panel">
          <div className="account-panel__head"><h2>Change password</h2><Lock size={16} className="muted" /></div>
          <div className="account-panel__body">
            <form
              className="stack gap-4"
              onSubmit={handleSubmit(() => {
                toast('Not stored', 'This demo never saves passwords. In production this would go to a secure backend.', 'info');
                reset();
              })}
              noValidate
            >
              <Field label="Current password" htmlFor="pw-current" error={errors.current?.message}>
                <Input id="pw-current" type="password" autoComplete="current-password" {...register('current')} />
              </Field>
              <Field label="New password" htmlFor="pw-next" error={errors.next?.message} hint="At least 8 characters">
                <Input id="pw-next" type="password" autoComplete="new-password" {...register('next')} />
              </Field>
              <Field label="Confirm new password" htmlFor="pw-confirm" error={errors.confirm?.message}>
                <Input id="pw-confirm" type="password" autoComplete="new-password" {...register('confirm')} />
              </Field>
              <button className="btn btn--primary btn--sm" type="submit">Update password</button>
            </form>
          </div>
        </section>

        <div className="stack gap-4">
          <section className="account-panel">
            <div className="account-panel__head"><h2>Sessions</h2></div>
            <div className="account-panel__body stack gap-3">
              <div className="payment-method" style={{ marginBottom: 0 }}>
                <span className="payment-method__icon"><Laptop size={18} /></span>
                <div className="payment-method__body">
                  <div className="payment-method__label">This browser</div>
                  <div className="payment-method__meta">Active now · demo session</div>
                </div>
                <span className="badge badge--success">Current</span>
              </div>
              <button className="btn btn--outline btn--sm" onClick={() => { signOut(); navigate('/account/login'); }}>Sign out of this device</button>
            </div>
          </section>

          <section className="account-panel">
            <div className="account-panel__head"><h2>Two-factor authentication</h2><ShieldCheck size={16} className="muted" /></div>
            <div className="account-panel__body">
              <div className="settings-row">
                <div>
                  <div className="settings-row__title">Authenticator app</div>
                  <div className="settings-row__desc">Requires backend verification and recovery codes. Not available in this frontend demo.</div>
                </div>
                <span className="badge badge--muted">Not connected</span>
              </div>
              <div className="notice notice--warning" style={{ marginTop: 'var(--space-3)' }}>
                <span>Never share one-time codes. A real store would never ask for your authenticator code by email.</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export const AccountSettings = () => {
  const prefs = usePreferencesStore();
  const { theme, setTheme } = useThemeStore();
  const [resetOpen, setResetOpen] = useState(false);
  useSeo({ title: 'Settings | VERDANT', description: 'Preferences, appearance and demo data controls.' });

  const themes = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ] as const;

  return (
    <>
      <AccountSectionHead title="Settings" description="Quiet preferences, stored in this browser." />
      <AccountDemoNote />
      <div className="account-grid-2">
        <section className="account-panel">
          <div className="account-panel__head"><h2>Notifications</h2><Bell size={16} className="muted" /></div>
          <div className="account-panel__body">
            {([
              ['orderUpdates', 'Order updates', 'Status changes for your demo orders.'],
              ['marketing', 'The slow letter', 'Occasional care notes and new arrivals.'],
              ['wishlistAlerts', 'Wishlist alerts', 'When a saved plant comes back in stock.'],
              ['careReminders', 'Care reminders', 'Seasonal reminders for your plants.'],
            ] as const).map(([key, label, desc]) => (
              <div className="settings-row" key={key}>
                <div>
                  <div className="settings-row__title">{label}</div>
                  <div className="settings-row__desc">{desc}</div>
                </div>
                <label className="switch">
                  <input type="checkbox" checked={prefs[key]} onChange={() => prefs.toggle(key)} aria-label={label} />
                  <span className="switch__track" aria-hidden="true" />
                </label>
              </div>
            ))}
            <p className="tiny muted" style={{ marginTop: 'var(--space-3)' }}>No email or SMS is sent from this demo.</p>
          </div>
        </section>

        <section className="account-panel">
          <div className="account-panel__head"><h2>Appearance & locale</h2></div>
          <div className="account-panel__body stack gap-4">
            <div>
              <div className="field__label" style={{ marginBottom: 'var(--space-2)' }}>Theme</div>
              <div className="row gap-2 wrap">
                {themes.map((t) => (
                  <button key={t.value} className={`chip${theme === t.value ? ' chip--active' : ''}`} aria-pressed={theme === t.value} onClick={() => setTheme(t.value)}>
                    <t.icon size={14} /> {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="settings-row">
              <div>
                <div className="settings-row__title">Currency</div>
                <div className="settings-row__desc">PKR · displayed as Rs.</div>
              </div>
              <span className="tiny muted">Fixed</span>
            </div>
            <div className="settings-row">
              <div>
                <div className="settings-row__title">Timezone</div>
                <div className="settings-row__desc">Asia/Karachi (PKT)</div>
              </div>
              <span className="tiny muted">Fixed</span>
            </div>
          </div>
        </section>

        <section className="account-panel" style={{ gridColumn: '1 / -1' }}>
          <div className="account-panel__head"><h2>Demo data</h2></div>
          <div className="account-panel__body">
            <div className="settings-row">
              <div>
                <div className="settings-row__title">Reset this browser’s demo</div>
                <div className="settings-row__desc">Clears cart, wishlist, orders, admin edits and preferences, then reloads the seeded nursery.</div>
              </div>
              <button className="btn btn--danger btn--sm" onClick={() => setResetOpen(true)}><Trash2 size={14} /> Reset demo</button>
            </div>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={resetOpen}
        title="Reset all demo data?"
        message="This clears everything stored by VERDANT in this browser and reloads the page. It cannot be undone."
        confirmLabel="Reset everything"
        onClose={() => setResetOpen(false)}
        onConfirm={() => {
          window.localStorage.clear();
          window.location.reload();
        }}
      />
    </>
  );
};
