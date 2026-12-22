import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  restaurantId: string;
  restaurantName: string;
}

export type AddToCartInput = Omit<CartItem, 'quantity'>;

interface CartStorageState {
  restaurantId: string | null;
  restaurantName: string | null;
  items: CartItem[];
}

interface CartContextValue {
  items: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  addToCart: (item: AddToCartInput) => void;
  incrementQuantity: (itemId: string) => void;
  decrementQuantity: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'foodease_cart_v1';
const DEMO_DELIVERY_FEE = 60;

const EMPTY_STATE: CartStorageState = {
  restaurantId: null,
  restaurantName: null,
  items: [],
};

function loadInitialCart(): CartStorageState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<CartStorageState>;
    if (!Array.isArray(parsed.items) || parsed.items.length === 0) {
      return EMPTY_STATE;
    }
    return {
      restaurantId: parsed.restaurantId ?? parsed.items[0].restaurantId ?? null,
      restaurantName: parsed.restaurantName ?? parsed.items[0].restaurantName ?? null,
      items: parsed.items,
    };
  } catch {
    return EMPTY_STATE;
  }
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartStorageState>(loadInitialCart);
  const [pendingItem, setPendingItem] = useState<AddToCartInput | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2500);
  }, []);

  const commitAddToCart = useCallback(
    (item: AddToCartInput, replaceExisting = false) => {
      setCart((prev) => {
        if (replaceExisting || prev.items.length === 0) {
          return {
            restaurantId: item.restaurantId,
            restaurantName: item.restaurantName,
            items: [{ ...item, quantity: 1 }],
          };
        }

        const existingIndex = prev.items.findIndex((i) => i.id === item.id);
        if (existingIndex >= 0) {
          const updated = prev.items.map((i, idx) =>
            idx === existingIndex ? { ...i, quantity: i.quantity + 1 } : i
          );
          return { ...prev, items: updated };
        }

        return {
          ...prev,
          items: [...prev.items, { ...item, quantity: 1 }],
        };
      });
      showToast(`${item.name} added to cart`);
    },
    [showToast]
  );

  const addToCart = useCallback(
    (item: AddToCartInput) => {
      if (
        cart.items.length > 0 &&
        cart.restaurantId &&
        cart.restaurantId !== item.restaurantId
      ) {
        setPendingItem(item);
        return;
      }
      commitAddToCart(item, false);
    },
    [cart.items.length, cart.restaurantId, commitAddToCart]
  );

  const incrementQuantity = useCallback((itemId: string) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      ),
    }));
  }, []);

  const decrementQuantity = useCallback((itemId: string) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === itemId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ),
    }));
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setCart((prev) => {
      const remaining = prev.items.filter((item) => item.id !== itemId);
      if (remaining.length === 0) {
        return EMPTY_STATE;
      }
      return { ...prev, items: remaining };
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart(EMPTY_STATE);
  }, []);

  const totalItems = useMemo(
    () => cart.items.reduce((sum, item) => sum + item.quantity, 0),
    [cart.items]
  );

  const subtotal = useMemo(
    () => cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart.items]
  );

  const deliveryFee = cart.items.length > 0 ? DEMO_DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  const value = useMemo<CartContextValue>(
    () => ({
      items: cart.items,
      restaurantId: cart.restaurantId,
      restaurantName: cart.restaurantName,
      totalItems,
      subtotal,
      deliveryFee,
      total,
      addToCart,
      incrementQuantity,
      decrementQuantity,
      removeItem,
      clearCart,
    }),
    [
      cart.items,
      cart.restaurantId,
      cart.restaurantName,
      totalItems,
      subtotal,
      deliveryFee,
      total,
      addToCart,
      incrementQuantity,
      decrementQuantity,
      removeItem,
      clearCart,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}

      {/* Toast confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 right-4 z-40 flex items-center gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-xs font-medium text-[var(--color-text-primary)] shadow-lg sm:bottom-6 sm:right-24 sm:text-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
          <span>{toastMessage}</span>
          <Link
            to="/cart"
            className="ml-1 font-semibold text-[var(--color-primary)] hover:underline"
          >
            View Cart
          </Link>
        </div>
      )}

      {/* Single-restaurant conflict confirmation modal */}
      {pendingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="replace-cart-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="w-full max-w-md rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <h2
                id="replace-cart-title"
                className="text-lg font-bold text-[var(--color-text-primary)]"
              >
                Start a new cart?
              </h2>
              <button
                type="button"
                onClick={() => setPendingItem(null)}
                aria-label="Close dialog"
                className="rounded-lg p-1 text-[var(--color-text-secondary)] hover:bg-[var(--color-soft-red)] hover:text-[var(--color-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Your cart currently contains items from{' '}
              <strong className="text-[var(--color-text-primary)]">
                {cart.restaurantName}
              </strong>
              . You can only order from one restaurant at a time. Clear your current cart
              and add{' '}
              <strong className="text-[var(--color-text-primary)]">
                {pendingItem.name}
              </strong>{' '}
              from{' '}
              <strong className="text-[var(--color-text-primary)]">
                {pendingItem.restaurantName}
              </strong>
              ?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPendingItem(null)}
                className="rounded-[var(--radius-button)] border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg)]"
              >
                Keep Current Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  const itemToAdd = pendingItem;
                  setPendingItem(null);
                  commitAddToCart(itemToAdd, true);
                }}
                className="rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                Clear Cart &amp; Add
              </button>
            </div>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
