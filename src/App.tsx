import { Suspense, lazy, type ComponentType } from 'react';
import { Route, Routes } from 'react-router-dom';
import { StoreLayout } from './components/layout/StoreLayout';

/* Route-level code splitting. Pages are loaded as separate chunks on navigation. */
type PageComponent = ComponentType;

const lazyNamed = (loader: () => Promise<Record<string, unknown>>, name: string) =>
  lazy(async () => {
    const module = await loader();
    return { default: module[name] as PageComponent };
  });

/* Storefront */
const Home = lazy(() => import('./pages/storefront/Home'));
const Shop = lazy(() => import('./pages/storefront/Shop'));
const CategoryPage = lazy(() => import('./pages/storefront/CategoryPage'));
const Collections = lazy(() => import('./pages/storefront/Collections'));
const CollectionDetail = lazy(() => import('./pages/storefront/CollectionDetail'));
const ProductDetail = lazy(() => import('./pages/storefront/ProductDetail'));
const SearchPage = lazy(() => import('./pages/storefront/SearchPage'));
const PlantFinder = lazy(() => import('./pages/storefront/PlantFinder'));
const Guides = lazy(() => import('./pages/storefront/Guides'));
const GuideDetail = lazy(() => import('./pages/storefront/GuideDetail'));
const About = lazy(() => import('./pages/storefront/About'));
const Contact = lazy(() => import('./pages/storefront/Contact'));
const Cart = lazy(() => import('./pages/storefront/Cart'));
const Checkout = lazy(() => import('./pages/storefront/Checkout'));
const OrderConfirmation = lazy(() => import('./pages/storefront/OrderConfirmation'));
const Wishlist = lazy(() => import('./pages/storefront/Wishlist'));
const Compare = lazy(() => import('./pages/storefront/Compare'));
const NotFound = lazy(() => import('./pages/storefront/NotFound'));
const InfoPage = lazy(() => import('./pages/storefront/InfoPage'));

/* Account */
const AccountLayout = lazyNamed(() => import('./pages/account/AccountLayout'), 'AccountLayout');
const AccountOverview = lazy(() => import('./pages/account/AccountOverview'));
const AccountOrders = lazyNamed(() => import('./pages/account/OrdersPages'), 'AccountOrders');
const AccountOrderDetail = lazyNamed(() => import('./pages/account/OrdersPages'), 'AccountOrderDetail');
const TrackOrder = lazyNamed(() => import('./pages/account/OrdersPages'), 'TrackOrder');
const AccountAddresses = lazyNamed(() => import('./pages/account/AddressPaymentReturnPages'), 'AccountAddresses');
const AccountPaymentMethods = lazyNamed(() => import('./pages/account/AddressPaymentReturnPages'), 'AccountPaymentMethods');
const AccountReturns = lazyNamed(() => import('./pages/account/AddressPaymentReturnPages'), 'AccountReturns');
const AccountProfile = lazyNamed(() => import('./pages/account/ProfileSecuritySettings'), 'AccountProfile');
const AccountSecurity = lazyNamed(() => import('./pages/account/ProfileSecuritySettings'), 'AccountSecurity');
const AccountSettings = lazyNamed(() => import('./pages/account/ProfileSecuritySettings'), 'AccountSettings');
const AccountWishlist = lazyNamed(() => import('./pages/account/ContentPages'), 'AccountWishlist');
const AccountReviews = lazyNamed(() => import('./pages/account/ContentPages'), 'AccountReviews');
const AccountSupport = lazyNamed(() => import('./pages/account/ContentPages'), 'AccountSupport');
const Login = lazyNamed(() => import('./pages/account/AuthPages'), 'Login');
const Register = lazyNamed(() => import('./pages/account/AuthPages'), 'Register');

/* Admin */
const AdminLayout = lazyNamed(() => import('./pages/admin/AdminLayout'), 'AdminLayout');
const AdminLogin = lazyNamed(() => import('./pages/admin/AdminSettingsLogin'), 'AdminLogin');
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminProducts = lazyNamed(() => import('./pages/admin/AdminProducts'), 'AdminProducts');
const AdminProductForm = lazyNamed(() => import('./pages/admin/AdminProducts'), 'AdminProductForm');
const AdminCategories = lazyNamed(() => import('./pages/admin/AdminTaxonomy'), 'AdminCategories');
const AdminCollections = lazyNamed(() => import('./pages/admin/AdminTaxonomy'), 'AdminCollections');
const AdminOrders = lazyNamed(() => import('./pages/admin/AdminSales'), 'AdminOrders');
const AdminCustomers = lazyNamed(() => import('./pages/admin/AdminSales'), 'AdminCustomers');
const AdminInventory = lazyNamed(() => import('./pages/admin/AdminInventoryReviews'), 'AdminInventory');
const AdminReviews = lazyNamed(() => import('./pages/admin/AdminInventoryReviews'), 'AdminReviews');
const AdminCoupons = lazyNamed(() => import('./pages/admin/AdminPromotions'), 'AdminCoupons');
const AdminDiscounts = lazyNamed(() => import('./pages/admin/AdminPromotions'), 'AdminDiscounts');
const AdminBanners = lazyNamed(() => import('./pages/admin/AdminPromotions'), 'AdminBanners');
const AdminGuides = lazyNamed(() => import('./pages/admin/AdminGuidesMarketing'), 'AdminGuides');
const AdminMarketing = lazyNamed(() => import('./pages/admin/AdminGuidesMarketing'), 'AdminMarketing');
const AdminAnalytics = lazyNamed(() => import('./pages/admin/AdminAnalyticsReports'), 'AdminAnalytics');
const AdminReports = lazyNamed(() => import('./pages/admin/AdminAnalyticsReports'), 'AdminReports');
const AdminSettings = lazyNamed(() => import('./pages/admin/AdminSettingsLogin'), 'AdminSettings');

const RouteFallback = () => (
  <div style={{ minHeight: '48svh', display: 'grid', placeItems: 'center', color: 'var(--muted)' }} role="status" aria-label="Loading page">
    <span className="spinner" />
  </div>
);

const App = () => (
  <Suspense fallback={<RouteFallback />}>
    <Routes>
      <Route element={<StoreLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="category/:slug" element={<CategoryPage />} />
        <Route path="collections" element={<Collections />} />
        <Route path="collections/:slug" element={<CollectionDetail />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="plant-finder" element={<PlantFinder />} />
        <Route path="plant-care-guides" element={<Guides />} />
        <Route path="plant-care-guides/:slug" element={<GuideDetail />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-confirmation/:id" element={<OrderConfirmation />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="compare" element={<Compare />} />
        <Route path="shipping" element={<InfoPage />} />
        <Route path="returns" element={<InfoPage />} />
        <Route path="privacy" element={<InfoPage />} />
        <Route path="terms" element={<InfoPage />} />
        <Route path="faq" element={<InfoPage />} />
        <Route path="account/login" element={<Login />} />
        <Route path="account/register" element={<Register />} />
        <Route path="account" element={<AccountLayout />}>
          <Route index element={<AccountOverview />} />
          <Route path="orders" element={<AccountOrders />} />
          <Route path="orders/:id" element={<AccountOrderDetail />} />
          <Route path="track-order" element={<TrackOrder />} />
          <Route path="addresses" element={<AccountAddresses />} />
          <Route path="payment-methods" element={<AccountPaymentMethods />} />
          <Route path="wishlist" element={<AccountWishlist />} />
          <Route path="reviews" element={<AccountReviews />} />
          <Route path="profile" element={<AccountProfile />} />
          <Route path="security" element={<AccountSecurity />} />
          <Route path="returns" element={<AccountReturns />} />
          <Route path="support" element={<AccountSupport />} />
          <Route path="settings" element={<AccountSettings />} />
        </Route>
        <Route path="404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="products/create" element={<AdminProductForm />} />
        <Route path="products/:id/edit" element={<AdminProductForm />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="collections" element={<AdminCollections />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="inventory" element={<AdminInventory />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="discounts" element={<AdminDiscounts />} />
        <Route path="coupons" element={<AdminCoupons />} />
        <Route path="banners" element={<AdminBanners />} />
        <Route path="plant-care-guides" element={<AdminGuides />} />
        <Route path="marketing" element={<AdminMarketing />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  </Suspense>
);

export default App;
