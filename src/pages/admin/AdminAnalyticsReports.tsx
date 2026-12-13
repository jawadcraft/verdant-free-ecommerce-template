import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, FileBarChart, FileSpreadsheet, Package, Users, Wallet } from 'lucide-react';
import { useSeo } from '../../hooks/useSeo';
import { AdminPageHeader } from './AdminLayout';
import { ChartBox, StatCard, chartTooltipStyle, useChartPalette } from '../../components/admin/widgets';
import { monthlySales, trafficSplit } from '../../data/adminAnalytics';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useOrderStore } from '../../stores/useOrderStore';
import { useCustomerStore } from '../../stores/useCustomerStore';
import { formatDate, formatPrice } from '../../utils/format';
import { categories } from '../../data/categories';
import { toast } from '../../stores/useToastStore';

export const AdminAnalytics = () => {
  const palette = useChartPalette();
  const products = useCatalogStore((s) => s.products);
  const orders = useOrderStore((s) => s.orders);
  useSeo({ title: 'Analytics · Admin | VERDANT', description: 'Store analytics (demo dataset).' });

  const totalRevenue = monthlySales.reduce((s, m) => s + m.revenue, 0);
  const totalOrders = monthlySales.reduce((s, m) => s + m.orders, 0);
  const visitors = monthlySales.reduce((s, m) => s + m.visitors, 0);
  const conversion = ((totalOrders / visitors) * 100).toFixed(1);

  const categoryMix = categories
    .map((c) => ({ name: c.shortName, value: products.filter((p) => p.category === c.slug).length }))
    .filter((d) => d.value > 0);

  return (
    <>
      <AdminPageHeader title="Analytics" description="An illustrative 12-month dataset, plus what this browser actually contains." />
      <div className="notice notice--demo">
        <span>
          The charts below use a clearly labelled demo dataset so the console can be evaluated as a design. Live figures in this browser: {orders.length} orders and {formatPrice(orders.reduce((s, o) => s + o.total, 0))} local revenue.
        </span>
      </div>

      <div className="admin-stats">
        <StatCard label="Revenue (12 mo)" value={formatPrice(totalRevenue)} meta="Illustrative dataset" icon={<Wallet size={16} />} trend={9} />
        <StatCard label="Orders (12 mo)" value={String(totalOrders)} meta="Illustrative dataset" icon={<Package size={16} />} trend={12} />
        <StatCard label="Visitors (12 mo)" value={new Intl.NumberFormat('en-PK').format(visitors)} meta="Illustrative dataset" icon={<Users size={16} />} trend={6} />
        <StatCard label="Conversion" value={`${conversion}%`} meta="Orders ÷ visitors" trend={1} />
        <StatCard label="Local orders" value={String(orders.length)} meta="This browser" icon={<FileBarChart size={16} />} />
      </div>

      <ChartBox title="Revenue & orders" meta="Demo dataset · 12 months" legend={[{ label: 'Revenue', color: palette.series[0] }, { label: 'Orders', color: palette.series[3] }]}>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <ComposedChart data={monthlySales} margin={{ top: 6, right: 6, left: -8, bottom: 0 }}>
              <CartesianGrid stroke={palette.grid} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartTooltipStyle(palette)} />
              <Area yAxisId="left" type="monotone" dataKey="revenue" fill={palette.series[1]} fillOpacity={0.18} stroke={palette.series[0]} strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="orders" stroke={palette.series[3]} strokeWidth={2} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </ChartBox>

      <div className="admin-chart-grid">
        <ChartBox title="Monthly visitors" meta="Demo dataset">
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={monthlySales} margin={{ top: 6, right: 6, left: -14, bottom: 0 }}>
                <CartesianGrid stroke={palette.grid} vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTooltipStyle(palette)} cursor={{ fill: palette.grid, opacity: 0.4 }} />
                <Bar dataKey="visitors" fill={palette.series[2]} radius={[3, 3, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartBox>

        <ChartBox title="Traffic sources" meta="Demo dataset">
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={trafficSplit} dataKey="value" nameKey="source" innerRadius={52} outerRadius={88} paddingAngle={3} strokeWidth={0}>
                  {trafficSplit.map((_, i) => <Cell key={i} fill={palette.series[i % palette.series.length]} />)}
                </Pie>
                <Tooltip contentStyle={chartTooltipStyle(palette)} formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-legend">
            {trafficSplit.map((t, i) => <span key={t.source}><i style={{ background: palette.series[i % palette.series.length] }} /> {t.source} · {t.value}%</span>)}
          </div>
        </ChartBox>
      </div>

      <div className="admin-chart-grid">
        <ChartBox title="Catalog depth" meta="Products per department">
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={categoryMix} layout="vertical" margin={{ top: 0, right: 12, left: 8, bottom: 0 }}>
                <CartesianGrid stroke={palette.grid} horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={82} tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTooltipStyle(palette)} cursor={{ fill: palette.grid, opacity: 0.4 }} />
                <Bar dataKey="value" fill={palette.series[1]} radius={[0, 3, 3, 0]} maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartBox>

        <ChartBox title="Revenue momentum" meta="Illustrative trend">
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <AreaChart data={monthlySales} margin={{ top: 6, right: 6, left: -12, bottom: 0 }}>
                <CartesianGrid stroke={palette.grid} vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} tick={{ fontSize: 11, fill: palette.axis }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTooltipStyle(palette)} />
                <Area type="monotone" dataKey="revenue" stroke={palette.series[0]} strokeWidth={2} fill={palette.series[1]} fillOpacity={0.16} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartBox>
      </div>
    </>
  );
};

const downloadCsv = (filename: string, rows: (string | number)[][]) => {
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
  toast('Report downloaded', filename);
};

export const AdminReports = () => {
  const orders = useOrderStore((s) => s.orders);
  const products = useCatalogStore((s) => s.products);
  const customers = useCustomerStore((s) => s.customers);
  useSeo({ title: 'Reports · Admin | VERDANT', description: 'Export local store data as CSV.' });

  const reports = [
    {
      title: 'Orders report',
      description: `${orders.length} orders with customer, status and totals.`,
      icon: <FileSpreadsheet size={20} />,
      action: () =>
        downloadCsv('verdant-orders.csv', [
          ['Reference', 'Date', 'Customer', 'City', 'Status', 'Payment', 'Subtotal', 'Shipping', 'Discount', 'Total'],
          ...orders.map((o) => [o.reference, o.createdAt.slice(0, 10), o.customerName, o.address.city, o.status, o.paymentMethodLabel, o.subtotal, o.shipping, o.discount, o.total]),
        ]),
    },
    {
      title: 'Inventory report',
      description: `${products.length} products with SKU, stock and price.`,
      icon: <Package size={20} />,
      action: () =>
        downloadCsv('verdant-inventory.csv', [
          ['SKU', 'Product', 'Category', 'Price (PKR)', 'Stock', 'Status'],
          ...products.map((p) => [p.sku, p.name, p.category, p.price, p.stock, p.status]),
        ]),
    },
    {
      title: 'Customer report',
      description: `${customers.length} demo customer profiles with tier and lifetime value.`,
      icon: <Users size={20} />,
      action: () =>
        downloadCsv('verdant-customers.csv', [
          ['Name', 'Email', 'Phone', 'Joined', 'Orders', 'Total spent', 'Tier'],
          ...customers.map((c) => [c.fullName, c.email, c.phone, c.joinedAt.slice(0, 10), c.ordersCount, c.totalSpent, c.tier]),
        ]),
    },
    {
      title: 'Sales summary',
      description: 'Revenue and order totals by status from local orders.',
      icon: <FileBarChart size={20} />,
      action: () => {
        const statuses = ['placed', 'processing', 'packed', 'dispatched', 'delivered', 'cancelled', 'return-requested'];
        downloadCsv('verdant-sales-summary.csv', [
          ['Status', 'Orders', 'Revenue (PKR)'],
          ...statuses.map((s) => [s, orders.filter((o) => o.status === s).length, orders.filter((o) => o.status === s).reduce((sum, o) => sum + o.total, 0)]),
        ]);
      },
    },
  ];

  return (
    <>
      <AdminPageHeader title="Reports" description="Real exports of the data in this browser. Generated locally as CSV." />
      <div className="admin-grid-2">
        {reports.map((r) => (
          <div className="chart-box stack gap-3" key={r.title}>
            <span style={{ color: 'var(--botanical)' }}>{r.icon}</span>
            <h2 className="chart-box__title">{r.title}</h2>
            <p className="small muted">{r.description}</p>
            <button className="btn btn--outline btn--sm" style={{ alignSelf: 'flex-start' }} onClick={r.action}>
              <Download size={14} /> Download CSV
            </button>
          </div>
        ))}
      </div>
      <div className="chart-box">
        <div className="chart-box__head"><h2 className="chart-box__title">Latest orders in the report</h2><span className="chart-box__meta">Generated {formatDate(new Date().toISOString())}</span></div>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Reference</th><th>Date</th><th>Customer</th><th>Status</th><th>Total</th></tr></thead>
            <tbody>
              {orders.slice(0, 6).map((o) => (
                <tr key={o.id}><td className="small">{o.reference}</td><td className="small muted">{formatDate(o.createdAt)}</td><td className="small">{o.customerName}</td><td className="small muted">{o.status}</td><td className="small">{formatPrice(o.total)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
