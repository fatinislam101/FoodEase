import { type FormEvent, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  CheckCircle2,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/orderService';
import type { OrderResponse } from '../types/order';
import { formatBDT } from '../utils/currency';

export function CheckoutPage() {
  const {
    items,
    restaurantId,
    restaurantName,
    subtotal,
    deliveryFee,
    total,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [showConfirmStep, setShowConfirmStep] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<OrderResponse | null>(null);

  if (placedOrder) {
    return (
      <section className="mx-auto max-w-2xl rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Order Placed
            </span>
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
              Order #{placedOrder.id} Confirmed
            </h1>
          </div>
        </div>

        <div className="mt-6 grid gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-[var(--color-text-secondary)]">
              Customer
            </p>
            <p className="mt-0.5 font-semibold text-[var(--color-text-primary)]">
              {placedOrder.customer_name}
            </p>
            <p className="text-xs text-[var(--color-text-secondary)]">
              {placedOrder.phone}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[var(--color-text-secondary)]">
              Delivery Address
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-text-primary)]">
              {placedOrder.delivery_address}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[var(--color-text-secondary)]">
              Restaurant
            </p>
            <p className="mt-0.5 font-semibold text-[var(--color-text-primary)]">
              {placedOrder.restaurant_name}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--color-soft-red)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
              {placedOrder.payment_method === 'COD'
                ? 'Cash on Delivery (COD)'
                : placedOrder.payment_method}
            </span>
            <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)]">
              Status: {placedOrder.status}
            </span>
          </div>
        </div>

        <div className="mt-6 space-y-2">
          <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">
            Ordered Items
          </h2>
          <ul className="divide-y divide-[var(--color-border)] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            {placedOrder.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between px-4 py-3 text-sm"
              >
                <span className="text-[var(--color-text-primary)]">
                  {item.item_name}{' '}
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    &times; {item.quantity}
                  </span>
                </span>
                <span className="font-semibold text-[var(--color-text-primary)]">
                  {formatBDT(Number(item.subtotal))}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
          <span className="text-base font-bold text-[var(--color-text-primary)]">
            Total Payable (COD)
          </span>
          <span className="text-xl font-bold text-[var(--color-primary)]">
            {formatBDT(Number(placedOrder.total))}
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/restaurants"
            className="flex-1 rounded-[var(--radius-button)] border border-[var(--color-border)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg)]"
          >
            Continue Shopping
          </Link>
          <Link
            to="/orders"
            className="flex-1 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            View My Orders
          </Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const handleOpenConfirm = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!customerName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('Please enter a Bangladesh phone number.');
      return;
    }
    if (!deliveryAddress.trim()) {
      setErrorMessage('Please enter your delivery address.');
      return;
    }

    setShowConfirmStep(true);
  };

  const handleConfirmPlaceOrder = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const created = await createOrder({
        customer_name: customerName.trim(),
        phone: phone.trim(),
        delivery_address: deliveryAddress.trim(),
        restaurant_id: restaurantId ?? 'unknown',
        restaurant_name: restaurantName ?? 'Restaurant',
        items: items.map((item) => ({
          item_id: item.id,
          item_name: item.name,
          unit_price: item.price.toFixed(2),
          quantity: item.quantity,
        })),
      });

      setPlacedOrder(created);
      clearCart();
    } catch (err) {
      setShowConfirmStep(false);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not place your order. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Cart
        </Link>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
          Checkout
        </h1>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          Ordering from{' '}
          <strong className="text-[var(--color-text-primary)]">
            {restaurantName}
          </strong>
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-[var(--color-primary)]/30 bg-[var(--color-soft-red)] px-4 py-3 text-sm text-[var(--color-primary-hover)]"
        >
          <AlertCircle className="h-4.5 w-4.5 shrink-0 text-[var(--color-primary)]" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleOpenConfirm}
          className="space-y-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] lg:col-span-7"
        >
          <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
            Delivery Details
          </h2>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-name"
              className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]"
            >
              <User className="h-3.5 w-3.5 text-[var(--color-primary)]" />
              Customer Name
            </label>
            <input
              id="checkout-name"
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Ayesha Rahman"
              className="w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-phone"
              className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--color-primary)]" />
              Bangladesh Phone Number
            </label>
            <input
              id="checkout-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +8801879989278"
              className="w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-address"
              className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]"
            >
              <MapPin className="h-3.5 w-3.5 text-[var(--color-primary)]" />
              Delivery Address
            </label>
            <textarea
              id="checkout-address"
              required
              rows={3}
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="House, Road, Area (e.g. House 12, Road 5, Dhanmondi, Dhaka)"
              className="w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-soft-red)]/60 p-4">
            <div className="flex items-center gap-2.5">
              <Banknote className="h-5 w-5 text-[var(--color-primary)]" />
              <div>
                <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Payment Method: Cash on Delivery (COD)
                </p>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Pay in cash when your order arrives.
                </p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
          >
            Review &amp; Confirm Order
          </button>
        </form>

        <aside className="lg:col-span-5">
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
              Order Summary
            </h2>
            <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
              {restaurantName}
            </p>

            <ul className="mt-4 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 py-3 text-sm"
                >
                  <span className="text-[var(--color-text-primary)]">
                    {item.name}{' '}
                    <span className="text-xs text-[var(--color-text-secondary)]">
                      &times; {item.quantity}
                    </span>
                  </span>
                  <span className="shrink-0 font-medium text-[var(--color-text-primary)]">
                    {formatBDT(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-[var(--color-text-secondary)]">Subtotal</dt>
                <dd className="font-medium text-[var(--color-text-primary)]">
                  {formatBDT(subtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[var(--color-text-secondary)]">Delivery Fee</dt>
                <dd className="font-medium text-[var(--color-text-primary)]">
                  {formatBDT(deliveryFee)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-3">
                <dt className="text-base font-bold text-[var(--color-text-primary)]">
                  Total (COD)
                </dt>
                <dd className="text-lg font-bold text-[var(--color-primary)]">
                  {formatBDT(total)}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      {/* Explicit Order Confirmation Modal */}
      {showConfirmStep && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-cod-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="w-full max-w-md rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-xl">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[var(--color-primary)]" />
              <h2
                id="confirm-cod-title"
                className="text-lg font-bold text-[var(--color-text-primary)]"
              >
                Confirm Cash on Delivery Order
              </h2>
            </div>

            <div className="mt-4 space-y-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5 text-xs">
              <p>
                <strong className="text-[var(--color-text-primary)]">Customer:</strong>{' '}
                {customerName} ({phone})
              </p>
              <p>
                <strong className="text-[var(--color-text-primary)]">Address:</strong>{' '}
                {deliveryAddress}
              </p>
              <p>
                <strong className="text-[var(--color-text-primary)]">Restaurant:</strong>{' '}
                {restaurantName}
              </p>
              <p>
                <strong className="text-[var(--color-text-primary)]">Total Payable (COD):</strong>{' '}
                <span className="font-bold text-[var(--color-primary)]">
                  {formatBDT(total)}
                </span>
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setShowConfirmStep(false)}
                className="rounded-[var(--radius-button)] border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg)] disabled:opacity-50"
              >
                Edit Details
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => void handleConfirmPlaceOrder()}
                className="inline-flex items-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
              >
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Placing Order...' : 'Confirm & Place Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
