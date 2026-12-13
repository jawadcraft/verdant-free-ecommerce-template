import { asset } from '../../utils/asset';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, ArrowUpRight, Boxes, Package, ShoppingBasket, Users, Wallet } from 'lucide-react';
import { useOrderStore } from '../../stores/useOrderStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useCustomerStore } from '../../stores/useCustomerStore';
import { useReviewStore } from '../../stores/useReviewStore';
import { useSeo } from '../../hooks/useSeo';
import { formatDate, formatPrice } from '../../utils/format';
import { StatusBadge } from '../../components/ui/Display';
import { AdminPageHeader } from './AdminLayout';
import { ChartBox, StatCard, chartTooltipStyle, useChartPalette } from '../../components/admin/widgets';
import { monthlySales } from '../../data/adminAnalytics';
import { categoryBySlug } from '../../data/categories';

const AdminDashboard = () => {
  const orders = useOrderStore((s) => s.orders);
  const products = useCatalogStore((s) => s.products);
  const categories = useCatalogStore((s) => s.categories);
  const customers = useCustomerStore((s) => s.customers);
  const reviews = useReviewStore((s) => s.reviews);
  const palette = useChartPalette();

  useSeo({ title: 'Admin Dashboard | VERDANT', description: 'Nursery administration dashboard.' });

  const validOrders = orders.filter((o) => o.status !== 'cancelled');
  const revenue = validOrders.reduce((sum, o) => sum + o.total, 0);
  const aov = validOrders.length ? Math.round(revenue / validOrders.length) : 0;
  const lowStock = products.filter((p) => p.stock <= 6).sort((a, b) => a.stock - b.stock);
  const pendingReviews = reviews.filter((r) => r.status === 'pending');

  const soldCounts = new Map<string, number>();
  orders.forEach((o) => o.items.forEach((i) => soldCounts.set(i.productId, (soldCounts.get(i.productId) ?? 0) + i.quantity)));
  const bestSellers = [...products]
    .map((p) => ({ product: p, sold: soldCounts.get(p.id) ?? 0 }))
    .sort((a, b) => b.sold - a.sold || b.product.rating - a.product.rating)
    .slice(0, 5);

  const categoryData = categories
    .map((c) => ({ name: c.shortName, value: products.filter((p) => p.category === c.slug).length }))
    .filter((d) => d.value > 0);

  const activity = [
    ...orders.slice(0, 3).map((o) => ({ id: `o-${o.id}`, text: `Order ${o.reference} · ${o.status.replace('-', ' ')}`, time: formatDate(o.createdAt) })),
    ...pendingReviews.slice(0, 2).map((r) => ({ id: `r-${r.id}`, text: `Review awaiting moderation from ${r.author}`, time: formatDate(r.createdAt) })),
    ...lowStock.slice(0, 2).map((p) => ({ id: `s-${p.id}`, text: `Low stock: ${p.name} (${p.stock} left)`, time: 'Inventory alert' })),
  ].slice(0, 6);

  return (
    <>
      <AdminPageHeader
        title="Good morning, nursery team."
        description="A snapshot of the storefront as it stands in this browser."
        actions={
          <>
            <Link to="/" className="btn btn--outline btn--sm">View storefront <ArrowUpRight size={14} /></Link>
            <Link to="/admin/products/create" className="btn btn--primary btn--sm">Add product</Link>
          </>
        }
      />

      <div className="admin-stats">
        <StatCard label="Total revenue" value={formatPrice(revenue)} meta="Local demo orders" icon={<Wallet size={16} />} trend={12} />
        <StatCard label="Orders" value={String(orders.length)} meta={`${validOrders.length} active / paid`} icon={<ShoppingBasket size={16} />} trend={8} />
        <StatCard label="Customers" value={String(customers.length)} meta="Seeded demo profiles" icon={<Users size={16} />} trend={4} />
        <StatCard label="Products" value={String(products.length)} meta={`${lowStock.length} low stock`} icon={<Package size={16} />} />
        <StatCard label="Avg. order value" value={formatPrice(aov)} meta="Excludes cancelled" icon={<Boxes size={16} />} trend={-2} />
      </div>

      <div className="admin-chart-grid">
        <ChartBox title="Revenue" meta="Demo dataset · last 12 months" legend={[{ label: 'Revenue (PKR)', color: palette.series[0] }]}>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <AreaChart data={monthlySales} margin={{ top: 6, right: 6, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={palette.series[1]} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={palette.series[1]} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={palette.grid} vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTooltipStyle(palette)} formatter={(value) => [formatPrice(Number(value)), 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke={palette.series[0]} strokeWidth={2} fill="url(#revenueFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartBox>

        <ChartBox title="Catalog mix" meta="Products by department">
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={3} strokeWidth={0}>
                  {categoryData.map((_, i) => <Cell key={i} fill={palette.series[i % palette.series.length]} />)}
                </Pie>
                <Tooltip contentStyle={chartTooltipStyle(palette)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-legend" style={{ marginTop: 'var(--space-2)' }}>
            {categoryData.slice(0, 5).map((d, i) => (
              <span key={d.name}><i style={{ background: palette.series[i % palette.series.length] }} /> {d.name} ({d.value})</span>
            ))}
          </div>
        </ChartBox>
      </div>

      <div className="admin-grid-2">
        <ChartBox title="Orders per month" meta="Demo dataset">
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <BarChart data={monthlySales} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
                <CartesianGrid stroke={palette.grid} vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTooltipStyle(palette)} cursor={{ fill: palette.grid, opacity: 0.4 }} />
                <Bar dataKey="orders" fill={palette.series[1]} radius={[3, 3, 0, 0]} maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartBox>

        <ChartBox title="Recent activity" meta="Live from this browser">
          <div className="admin-activity">
            {activity.map((item) => (
              <div className="admin-activity__item" key={item.id}>
                <span className="admin-activity__dot" aria-hidden="true" />
                <div>
                  <div>{item.text}</div>
                  <div className="admin-activity__time">{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </ChartBox>
      </div>

      <div className="admin-grid-2">
        <div className="chart-box">
          <div className="chart-box__head">
            <h2 className="chart-box__title">Recent orders</h2>
            <Link to="/admin/orders" className="tiny muted row gap-1" style={{ textDecoration: 'underline' }}>Manage <ArrowRight size={12} /></Link>
          </div>
          <div className="table-wrap">
            <table className="table" style={{ minWidth: 520 }}>
              <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {orders.slice(0, 5).map((o) => (
                  <tr key={o.id}>
                    <td><span className="small">{o.reference}</span><br /><span className="tiny muted">{formatDate(o.createdAt)}</span></td>
                    <td className="small">{o.customerName}</td>
                    <td className="small">{formatPrice(o.total)}</td>
                    <td><StatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="chart-box">
          <div className="chart-box__head">
            <h2 className="chart-box__title">Low stock</h2>
            <Link to="/admin/inventory" className="tiny muted" style={{ textDecoration: 'underline' }}>Inventory</Link>
          </div>
          {lowStock.slice(0, 4).map((p) => (
            <div className="low-stock-row" key={p.id}>
              <img src={asset(p.images[0]?.src)} alt="" />
              <div style={{ minWidth: 0 }}>
                <div className="small" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
                <div className="tiny muted">{categoryBySlug(p.category)?.shortName}</div>
              </div>
              <span className={`low-stock-row__stock badge ${p.stock === 0 ? 'badge--danger' : 'badge--warning'}`}>{p.stock === 0 ? 'Out' : `${p.stock} left`}</span>
            </div>
          ))}
          {lowStock.length === 0 && <p className="small muted">Everything is well stocked.</p>}
        </div>
      </div>

      <div className="chart-box">
        <div className="chart-box__head">
          <h2 className="chart-box__title">Best-selling plants</h2>
          <span className="chart-box__meta">By units in local orders</span>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Units sold</th><th>Stock</th></tr></thead>
            <tbody>
              {bestSellers.map(({ product, sold }) => (
                <tr key={product.id}>
                  <td>
                    <div className="table__product">
                      <img className="table__thumb" src={asset(product.images[0]?.src)} alt="" />
                      <Link to={`/admin/products/${product.id}/edit`} className="small">{product.name}</Link>
                    </div>
                  </td>
                  <td className="small muted">{categoryBySlug(product.category)?.shortName}</td>
                  <td className="small">{formatPrice(product.price)}</td>
                  <td className="small">{sold}</td>
                  <td className="small">{product.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
