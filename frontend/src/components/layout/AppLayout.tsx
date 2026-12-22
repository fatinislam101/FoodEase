import { type FormEvent, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Instagram,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  Twitter,
  User,
  X,
} from 'lucide-react';
import { FoodEaseLogo } from '../common/FoodEaseLogo';
import { FoodEaseAssistant } from '../assistant/FoodEaseAssistant';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/restaurants', label: 'Restaurants' },
  { to: '/about', label: 'About' },
];

const DELIVERY_AREAS = [
  'Dhanmondi, Dhaka',
  'Gulshan 2, Dhaka',
  'Banani, Dhaka',
  'Uttara, Dhaka',
  'Mirpur 10, Dhaka',
];

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState(DELIVERY_AREAS[0]);
  const [navSearch, setNavSearch] = useState('');
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  const handleNavSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = navSearch.trim();
    setMobileOpen(false);
    navigate(trimmed ? `/restaurants?q=${encodeURIComponent(trimmed)}` : '/restaurants');
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-[var(--radius-button)] px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[var(--color-soft-red)] text-[var(--color-primary)]'
        : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-soft-red)]/60 hover:text-[var(--color-text-primary)]'
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text-primary)]">
      <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[var(--container-max)] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link to="/" aria-label="FoodEase Home">
              <FoodEaseLogo size="md" />
            </Link>

            <div className="hidden items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs lg:flex">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" />
              <label htmlFor="delivery-area-select" className="sr-only">
                Delivery location
              </label>
              <select
                id="delivery-area-select"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="cursor-pointer bg-transparent font-medium text-[var(--color-text-primary)] focus:outline-none"
              >
                {DELIVERY_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <form
            onSubmit={handleNavSearch}
            className="hidden max-w-xs flex-1 items-center lg:flex"
          >
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-secondary)]" />
              <input
                type="search"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                placeholder="Search restaurants or dishes..."
                aria-label="Quick search"
                className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] py-1.5 pl-9 pr-3 text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:outline-none"
              />
            </div>
          </form>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link
              to="/cart"
              aria-label={`Shopping cart (${totalItems} items)`}
              className="relative flex h-9 w-9 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[var(--color-primary)] px-1 text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                {user.is_staff && (
                  <Link
                    to="/admin"
                    className="rounded-[var(--radius-button)] border border-[var(--color-primary)]/40 px-2.5 py-1.5 text-xs font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-soft-red)]"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  to="/orders"
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-button)] bg-[var(--color-soft-red)] px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
                >
                  <User className="h-3.5 w-3.5" />
                  {user.username}
                </Link>
                <button
                  type="button"
                  onClick={() => void logout()}
                  aria-label="Logout"
                  className="inline-flex items-center gap-1 rounded-[var(--radius-button)] border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-[var(--radius-button)] px-3 py-2 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-soft-red)]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <Link
              to="/cart"
              aria-label={`Shopping cart (${totalItems} items)`}
              className="relative flex h-9 w-9 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)]"
            >
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[var(--color-primary)] px-1 text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-soft-red)]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="space-y-3 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 md:hidden">
            <div className="flex items-center gap-2 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-xs">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
              <select
                aria-label="Delivery location"
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full bg-transparent font-medium text-[var(--color-text-primary)] focus:outline-none"
              >
                {DELIVERY_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <form onSubmit={handleNavSearch} className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-secondary)]" />
              <input
                type="search"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                placeholder="Search restaurants or dishes..."
                aria-label="Mobile search"
                className="w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] py-2 pl-9 pr-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            </form>

            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={linkClass}
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 flex gap-2.5 border-t border-[var(--color-border)] pt-3">
                {isAuthenticated && user ? (
                  <>
                    <Link
                      to="/orders"
                      onClick={() => setMobileOpen(false)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-button)] bg-[var(--color-soft-red)] px-3 py-2 text-sm font-semibold text-[var(--color-primary)]"
                    >
                      <User className="h-4 w-4" />
                      {user.username}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        void logout();
                      }}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-button)] border border-[var(--color-border)] px-3 py-2 text-sm font-medium text-[var(--color-text-primary)]"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 rounded-[var(--radius-button)] border border-[var(--color-border)] px-3 py-2 text-center text-sm font-medium text-[var(--color-text-primary)]"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-3 py-2 text-center text-sm font-semibold text-white"
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-[var(--container-max)] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="mt-12 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-[var(--container-max)] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <Link to="/" aria-label="FoodEase Home" className="inline-flex">
                <FoodEaseLogo size="sm" />
              </Link>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Thoughtful meal discovery and personalized AI food assistance, crafted for
                effortless everyday dining across Bangladesh.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                Navigation
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--color-text-secondary)]">
                <li>
                  <Link to="/" className="transition-colors hover:text-[var(--color-primary)]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/restaurants"
                    className="transition-colors hover:text-[var(--color-primary)]"
                  >
                    Restaurants
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition-colors hover:text-[var(--color-primary)]">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/orders" className="transition-colors hover:text-[var(--color-primary)]">
                    Orders
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                Contact
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--color-text-secondary)]">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[var(--color-primary)]" />
                  <a
                    href="mailto:support@foodease.com"
                    className="transition-colors hover:text-[var(--color-primary)]"
                  >
                    support@foodease.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[var(--color-primary)]" />
                  <a
                    href="tel:+8801879989278"
                    className="transition-colors hover:text-[var(--color-primary)]"
                  >
                    +8801879989278
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--color-primary)]" />
                  <span>Dhaka, Bangladesh</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                Follow Us
              </h3>
              <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                Stay updated on new restaurants and smart meal features.
              </p>
              <div className="mt-4 flex items-center gap-2.5">
                <a
                  href="#instagram"
                  aria-label="FoodEase on Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-soft-red)] hover:text-[var(--color-primary)]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="#twitter"
                  aria-label="FoodEase on Twitter"
                  className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-soft-red)] hover:text-[var(--color-primary)]"
                >
                  <Twitter className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-text-secondary)] sm:flex-row">
            <span>&copy; {new Date().getFullYear()} FoodEase. All rights reserved.</span>
            <div className="flex gap-5">
              <Link to="/login" className="hover:text-[var(--color-primary)]">
                Login
              </Link>
              <Link to="/register" className="hover:text-[var(--color-primary)]">
                Register
              </Link>
              <Link to="/cart" className="hover:text-[var(--color-primary)]">
                Cart
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <FoodEaseAssistant />
    </div>
  );
}
