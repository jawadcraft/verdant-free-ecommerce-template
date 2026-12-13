import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  CreditCard,
  Heart,
  Home,
  LifeBuoy,
  Lock,
  LogOut,
  MapPin,
  MessageSquare,
  Package,
  RotateCcw,
  Settings,
  Star,
  Truck,
  User,
} from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { initials } from '../../utils/format';

const primary = [
  { to: '/account', label: 'Overview', icon: Home, end: true },
  { to: '/account/orders', label: 'Orders', icon: Package },
  { to: '/account/track-order', label: 'Track order', icon: Truck },
  { to: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/account/reviews', label: 'Reviews', icon: Star },
  { to: '/account/returns', label: 'Returns', icon: RotateCcw },
];

const secondary = [
  { to: '/account/addresses', label: 'Addresses', icon: MapPin },
  { to: '/account/payment-methods', label: 'Payment methods', icon: CreditCard },
  { to: '/account/profile', label: 'Profile', icon: User },
  { to: '/account/security', label: 'Security', icon: Lock },
  { to: '/account/settings', label: 'Settings', icon: Settings },
  { to: '/account/support', label: 'Support', icon: LifeBuoy },
];

export const AccountLayout = () => {
  const customer = useAuthStore((s) => s.customer);
  const signOut = useAuthStore((s) => s.signOut);
  const location = useLocation();
  const navigate = useNavigate();

  if (!customer) {
    return <Navigate to="/account/login" state={{ from: location.pathname }} replace />;
  }

  return (
    <div className="container account-shell">
      <nav className="account-nav" aria-label="Account">
        <span className="account-nav__label">Your account · Demo</span>
        <div className="row gap-3" style={{ padding: '0 var(--space-3) var(--space-3)' }}>
          <span className="quote__avatar" aria-hidden="true">{initials(customer.fullName)}</span>
          <span>
            <span className="small" style={{ display: 'block' }}>{customer.fullName}</span>
            <span className="tiny muted">{customer.email}</span>
          </span>
        </div>
        {primary.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `account-nav__link${isActive ? ' is-active' : ''}`}>
            <item.icon size={16} strokeWidth={1.7} /> {item.label}
          </NavLink>
        ))}
        <div className="account-nav__sep" />
        {secondary.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `account-nav__link${isActive ? ' is-active' : ''}`}>
            <item.icon size={16} strokeWidth={1.7} /> {item.label}
          </NavLink>
        ))}
        <div className="account-nav__sep" />
        <button
          className="account-nav__link"
          onClick={() => {
            signOut();
            navigate('/account/login');
          }}
        >
          <LogOut size={16} strokeWidth={1.7} /> Sign out
        </button>
        <NavLink to="/shop" className="account-nav__link">
          <ArrowUpRight size={16} strokeWidth={1.7} /> Back to the nursery
        </NavLink>
      </nav>
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export const AccountSectionHead = ({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) => (
  <div className="account-head">
    <div>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
    {action}
  </div>
);

export const AccountDemoNote = () => (
  <p className="demo-note" style={{ marginBottom: 'var(--space-4)' }}>
    <MessageSquare size={12} /> Demo account · data stored in this browser
  </p>
);
