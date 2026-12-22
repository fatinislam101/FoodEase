import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Banknote,
  ClipboardList,
  Eye,
  RefreshCw,
  Users,
  X,
} from 'lucide-react';
import {
  getAdminDashboard,
  getAdminOrders,
  updateOrderStatus,
} from '../services/adminService';
import {
  type AdminDashboardStats,
  type AdminOrder,
  ORDER_STATUS_OPTIONS,
  type OrderStatus,
} from '../types/admin';
import { formatBDT } from '../utils/currency';

const FILTER_TABS: Array<'All' | OrderStatus> = ['All', ...ORDER_STATUS_OPTIONS];

export function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<number | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const [statsData, ordersData] = await Promise.all([
        getAdminDashboard(),
        getAdminOrders(statusFilter),
      ]);
      setStats(statsData);
      setOrders(ordersData);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to load admin dashboard.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const handleStatusChange = async (orderId: number, newStatus: OrderStatus) => {
    setUpdatingOrderId(orderId);
    setErrorMessage(null);
    try {
      const updated = await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((order) => (order.id === orderId ? updated : order))
      );
      if (selectedOrder?.id === orderId) {
        setSelectedOrder(updated);
      }
      const refreshedStats = await getAdminDashboard();
      setStats(refreshedStats);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to update order status.'
      );
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full bg-[var(--color-soft-red)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
            Staff Administration
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Monitor orders, update delivery statuses, and review delivered revenue.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadDashboard()}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-[var(--color-primary)]/30 bg-[var(--color-soft-red)] px-4 py-3 text-sm text-[var(--color-primary-hover)]"
        >
          <AlertCircle className="h-4.5 w-4.5 shrink-0 text-[var(--color-primary)]" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Statistics Grid */}
      {stats && (
        <section
          aria-label="Dashboard statistics"
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
              <span>Total Orders</span>
              <ClipboardList className="h-4 w-4 text-[var(--color-primary)]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[var(--color-text-primary)]">
              {stats.total_orders}
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
              <span>Registered Customers</span>
              <Users className="h-4 w-4 text-[var(--color-primary)]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[var(--color-text-primary)]">
              {stats.total_customers}
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
              <span>Delivered Revenue</span>
              <Banknote className="h-4 w-4 text-[var(--color-primary)]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[var(--color-primary)]">
              {formatBDT(Number(stats.delivered_revenue))}
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
            <p className="text-xs text-[var(--color-text-secondary)]">Status Breakdown</p>
            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
              <span>Pending: <strong>{stats.pending_orders}</strong></span>
              <span>Preparing: <strong>{stats.preparing_orders}</strong></span>
              <span>On Way: <strong>{stats.out_for_delivery_orders}</strong></span>
              <span>Delivered: <strong>{stats.delivered_orders}</strong></span>
            </div>
          </div>
        </section>
      )}

      {/* Status Filter Pills */}
      <div
        role="group"
        aria-label="Filter orders by status"
        className="flex flex-wrap gap-2"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = statusFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)]'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Orders List / Table */}
      {isLoading ? (
        <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center text-sm text-[var(--color-text-secondary)] shadow-[var(--shadow-card)]">
          Loading orders...
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center text-sm text-[var(--color-text-secondary)] shadow-[var(--shadow-card)]">
          No orders found for this filter.
        </div>
      ) : (
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--color-border)] bg-[var(--color-bg)] text-xs font-semibold text-[var(--color-text-secondary)]">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Restaurant</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-[var(--color-bg)]/50">
                    <td className="px-4 py-3 font-semibold text-[var(--color-text-primary)]">
                      #{order.id}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-[var(--color-text-primary)]">
                        {order.customer_name}
                      </div>
                      <div className="text-xs text-[var(--color-text-secondary)]">
                        {order.phone}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[var(--color-text-primary)]">
                      {order.restaurant_name}
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--color-text-secondary)]">
                      {new Date(order.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[var(--color-primary)]">
                      {formatBDT(Number(order.total))}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Update status for order ${order.id}`}
                        value={order.status}
                        disabled={updatingOrderId === order.id}
                        onChange={(e) =>
                          void handleStatusChange(
                            order.id,
                            e.target.value as OrderStatus
                          )
                        }
                        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-1.5 text-xs font-semibold text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:outline-none disabled:opacity-50"
                      >
                        {ORDER_STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] px-2.5 py-1.5 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-order-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="admin-order-detail-title"
                  className="text-lg font-bold text-[var(--color-text-primary)]"
                >
                  Order #{selectedOrder.id}
                </h2>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {selectedOrder.restaurant_name} &bull; {selectedOrder.payment_method}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="rounded-lg p-1 text-[var(--color-text-secondary)] hover:bg-[var(--color-soft-red)] hover:text-[var(--color-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5 text-xs">
              <p>
                <strong>Customer:</strong> {selectedOrder.customer_name} (
                {selectedOrder.phone})
              </p>
              {selectedOrder.user_username && (
                <p>
                  <strong>Account:</strong> @{selectedOrder.user_username}
                </p>
              )}
              <p>
                <strong>Address:</strong> {selectedOrder.delivery_address}
              </p>
              <p>
                <strong>Status:</strong> {selectedOrder.status}
              </p>
            </div>

            <ul className="mt-4 divide-y divide-[var(--color-border)] rounded-xl border border-[var(--color-border)]">
              {selectedOrder.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between px-3.5 py-2.5 text-xs sm:text-sm"
                >
                  <span>
                    {item.item_name} &times; {item.quantity}
                  </span>
                  <span className="font-semibold">
                    {formatBDT(Number(item.subtotal))}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-3 text-sm font-bold">
              <span>Total</span>
              <span className="text-[var(--color-primary)]">
                {formatBDT(Number(selectedOrder.total))}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
