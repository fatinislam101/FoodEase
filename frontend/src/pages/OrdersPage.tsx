import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Banknote,
  Clock,
  RefreshCw,
  ShoppingBag,
} from 'lucide-react';
import { getOrders } from '../services/orderService';
import type { OrderResponse } from '../types/order';
import { formatBDT } from '../utils/currency';

export function OrdersPage() {
  const [orders, setOrders] = useState<OrderResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to load order history.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchOrders();
  }, [fetchOrders]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
            My Orders
          </h1>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)] sm:text-sm">
            Your Cash on Delivery order history, newest first.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchOrders()}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {isLoading && (
        <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center text-sm text-[var(--color-text-secondary)] shadow-[var(--shadow-card)]">
          Loading orders...
        </section>
      )}

      {!isLoading && errorMessage && (
        <section
          role="alert"
          className="rounded-[var(--radius-card)] border border-[var(--color-primary)]/30 bg-[var(--color-soft-red)] p-6 text-center"
        >
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--color-primary)]">
            <AlertCircle className="h-5 w-5" />
          </div>
          <p className="mt-3 text-sm font-medium text-[var(--color-primary-hover)]">
            {errorMessage}
          </p>
          <button
            type="button"
            onClick={() => void fetchOrders()}
            className="mt-4 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            Try Again
          </button>
        </section>
      )}

      {!isLoading && !errorMessage && orders.length === 0 && (
        <section className="mx-auto max-w-xl rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center shadow-[var(--shadow-card)]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-soft-red)] text-[var(--color-primary)]">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[var(--color-text-primary)]">
            No orders yet
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Place your first Cash on Delivery order from our restaurants.
          </p>
          <Link
            to="/restaurants"
            className="mt-5 inline-flex items-center rounded-[var(--radius-button)] bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            Browse Restaurants
          </Link>
        </section>
      )}

      {!isLoading && !errorMessage && orders.length > 0 && (
        <section aria-label="Order history list" className="space-y-4">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-border)] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-bold text-[var(--color-text-primary)]">
                      Order #{order.id}
                    </h2>
                    <span className="rounded-full bg-[var(--color-soft-red)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-primary)]">
                      {order.status}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-text-secondary)]">
                      <Banknote className="h-3 w-3 text-[var(--color-primary)]" />
                      {order.payment_method}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--color-text-primary)]">
                    {order.restaurant_name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--color-text-secondary)]">
                    <Clock className="h-3 w-3" />
                    {new Date(order.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-[var(--color-text-secondary)]">Total</p>
                  <p className="text-lg font-bold text-[var(--color-primary)]">
                    {formatBDT(Number(order.total))}
                  </p>
                </div>
              </div>

              <ul className="mt-3 space-y-1.5 text-sm">
                {order.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between text-xs sm:text-sm"
                  >
                    <span className="text-[var(--color-text-primary)]">
                      {item.item_name}{' '}
                      <span className="text-[var(--color-text-secondary)]">
                        &times; {item.quantity}
                      </span>
                    </span>
                    <span className="font-medium text-[var(--color-text-primary)]">
                      {formatBDT(Number(item.subtotal))}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
