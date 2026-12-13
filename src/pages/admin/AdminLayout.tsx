import { useState } from 'react';
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  Boxes,
  ChevronRight,
  ClipboardList,
  FileBarChart,
  Flower2,
  GalleryVerticalEnd,
  LayoutDashboard,
  Leaf,
  LogOut,
  Megaphone,
  Menu,
  Package,
  Percent,
  Settings,
  ShoppingBasket,
  Star,
  Store,
  Ticket,
  Users,
  X,
} from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { useOrderStore } from '../../stores/useOrderStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useReviewStore } from '../../stores/useReviewStore';
import { ThemeToggle } from '../../components/layout/ThemeToggle';

interface NavLinkDef {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  end?: boolean;
  badge?: number;
}

export const AdminLayout = () => {
  const adminAuthenticated = useAuthStore((s) => s.adminAuthenticated);
  const adminSignOut = useAuthStore((s) => s.adminSignOut);
  const orders = useOrderStore((s) => s.orders);
  const products = useCatalogStore((s) => s.products);
  const reviews = useReviewStore((s) => s.reviews);
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!adminAuthenticated) return <Navigate to="/admin/login" replace />;

  const openOrders = orders.filter((o) => !['delivered', 'cancelled'].includes(o.status)).length;
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const pendingReviews = reviews.filter((r) => r.status === 'pending').length;

  const groups: { label: string; links: NavLinkDef[] }[] = [
    {
      label: 'Overview',
      links: [
        { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
        { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
        { to: '/admin/reports', label: 'Reports', icon: FileBarChart },
      ],
    },
    {
      label: 'Catalog',
      links: [
        { to: '/admin/products', label: 'Products', icon: Package },
        { to: '/admin/categories', label: 'Categories', icon: Flower2 },
        { to: '/admin/collections', label: 'Collections', icon: GalleryVerticalEnd },
        { to: '/admin/inventory', label: 'Inventory', icon: Boxes, badge: lowStock },
      ],
    },
    {
      label: 'Sales',
      links: [
        { to: '/admin/orders', label: 'Orders', icon: ShoppingBasket, badge: openOrders },
        { to: '/admin/customers', label: 'Customers', icon: Users },
        { to: '/admin/discounts', label: 'Discounts', icon: Percent },
        { to: '/admin/coupons', label: 'Coupons', icon: Ticket },
      ],
    },
    {
      label: 'Content',
      links: [
        { to: '/admin/banners', label: 'Banners', icon: Megaphone },
        { to: '/admin/plant-care-guides', label: 'Care guides', icon: BookOpen },
        { to: '/admin/marketing', label: 'Marketing', icon: ClipboardList },
        { to: '/admin/reviews', label: 'Reviews', icon: Star, badge: pendingReviews },
      ],
    },
    {
      label: 'System',
      links: [{ to: '/admin/settings', label: 'Settings', icon: Settings }],
    },
  ];

  const allLinks = groups.flatMap((g) => g.links);
  const current =
    allLinks
      .filter((l) => (l.end ? location.pathname === l.to : location.pathname.startsWith(l.to)))
      .sort((a, b) => b.to.length - a.to.length)[0] ?? allLinks[0];

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar${sidebarOpen ? ' is-open' : ''}`} aria-label="Admin navigation">
        <div className="admin-brand">
          <span className="admin-brand__name">Verdant</span>
          <span className="admin-brand__sub">Nursery console</span>
        </div>
        <nav className="admin-nav">
          {groups.map((group) => (
            <div className="admin-nav__group" key={group.label}>
              <span className="admin-nav__label">{group.label}</span>
              {group.links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) => `admin-nav__link${isActive ? ' is-active' : ''}`}
                >
                  <link.icon size={16} strokeWidth={1.7} />
                  {link.label}
                  {typeof link.badge === 'number' && link.badge > 0 && <span className="admin-nav__badge">{link.badge}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="admin-sidebar__foot">
          <NavLink to="/" className="admin-nav__link"><Store size={16} /> View storefront</NavLink>
          <button className="admin-nav__link" onClick={() => { adminSignOut(); navigate('/admin/login'); }}>
            <LogOut size={16} /> Sign out
          </button>
          <p className="admin-sidebar__note">Simulated admin access. A production console requires server-side authorization.</p>
        </div>
      </aside>

      {sidebarOpen && <div className="drawer-backdrop" onClick={() => setSidebarOpen(false)} aria-hidden="true" style={{ zIndex: 70 }} />}

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button className="icon-btn admin-mobile-toggle" onClick={() => setSidebarOpen((v) => !v)} aria-label="Toggle admin menu" aria-expanded={sidebarOpen}>
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <span className="tiny muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              Admin <ChevronRight size={12} /> {current?.label}
            </span>
          </div>
          <div className="admin-topbar__right">
            <span className="badge badge--muted" style={{ display: 'inline-flex' }}><Leaf size={11} /> Demo console</span>
            <ThemeToggle compact />
            <span className="quote__avatar" style={{ width: 34, height: 34, fontSize: 'var(--text-2xs)' }} aria-hidden="true">VA</span>
          </div>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export const AdminPageHeader = ({ title, description, actions }: { title: string; description?: string; actions?: React.ReactNode }) => (
  <div className="admin-page-head">
    <div>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
    {actions && <div className="row gap-2 wrap">{actions}</div>}
  </div>
);
