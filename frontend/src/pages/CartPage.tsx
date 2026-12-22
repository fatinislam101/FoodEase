import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatBDT } from '../utils/currency';

export function CartPage() {
  const {
    items,
    restaurantId,
    restaurantName,
    totalItems,
    subtotal,
    deliveryFee,
    total,
    incrementQuantity,
    decrementQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-xl rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center shadow-[var(--shadow-card)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-soft-red)] text-[var(--color-primary)]">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-xl font-bold text-[var(--color-text-primary)]">
          Your cart is empty
        </h1>
        <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
          Explore our Bangladeshi restaurants and add your favorite dishes to get started.
        </p>
        <Link
          to="/restaurants"
          className="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
        >
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
            Your Cart
          </h1>
          {restaurantName && (
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              Ordering from{' '}
              {restaurantId ? (
                <Link
                  to={`/restaurants/${restaurantId}`}
                  className="font-semibold text-[var(--color-primary)] hover:underline"
                >
                  {restaurantName}
                </Link>
              ) : (
                <strong className="text-[var(--color-text-primary)]">
                  {restaurantName}
                </strong>
              )}{' '}
              ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="inline-flex items-center gap-1.5 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Clear Cart
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Cart Items */}
        <section
          aria-label="Cart items"
          className="space-y-4 lg:col-span-8"
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 shrink-0 rounded-xl border border-[var(--color-border)] object-cover"
                />
                <div className="space-y-1">
                  <h2 className="text-base font-semibold text-[var(--color-text-primary)]">
                    {item.name}
                  </h2>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    {item.restaurantName}
                  </p>
                  <p className="text-xs font-medium text-[var(--color-text-secondary)]">
                    Unit price: {formatBDT(item.price)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-3 sm:border-t-0 sm:pt-0">
                <div className="flex items-center gap-2 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] p-1">
                  <button
                    type="button"
                    onClick={() => decrementQuantity(item.id)}
                    disabled={item.quantity <= 1}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface)] disabled:opacity-40"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-6 text-center text-sm font-semibold text-[var(--color-text-primary)]">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => incrementQuantity(item.id)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface)]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-sm font-bold text-[var(--color-text-primary)]">
                    {formatBDT(item.price * item.quantity)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
                  >
                    <Trash2 className="h-3 w-3" />
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}

          <div className="pt-2">
            <Link
              to="/restaurants"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </div>
        </section>

        {/* Order Summary */}
        <aside className="lg:col-span-4">
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
              Order Summary
            </h2>

            <dl className="mt-4 space-y-3 border-b border-[var(--color-border)] pb-4 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-[var(--color-text-secondary)]">Order Subtotal</dt>
                <dd className="font-medium text-[var(--color-text-primary)]">
                  {formatBDT(subtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[var(--color-text-secondary)]">
                  Delivery Fee (demo)
                </dt>
                <dd className="font-medium text-[var(--color-text-primary)]">
                  {formatBDT(deliveryFee)}
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-base font-bold text-[var(--color-text-primary)]">
                Total Amount
              </span>
              <span className="text-lg font-bold text-[var(--color-primary)]">
                {formatBDT(total)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="mt-6 block w-full rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              Proceed to Checkout
            </Link>
            <p className="mt-2 text-center text-[11px] text-[var(--color-text-secondary)]">
              Cash on Delivery (COD) available.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
