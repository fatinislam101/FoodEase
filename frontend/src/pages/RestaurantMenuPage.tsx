import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Clock,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import { MenuItemCard } from '../components/restaurants/MenuItemCard';
import {
  getRestaurantById,
  getRestaurantMenu,
} from '../services/restaurantService';
import type { MenuItem, Restaurant } from '../types/restaurant';

export function RestaurantMenuPage() {
  const { id } = useParams<{ id: string }>();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadRestaurantAndMenu = useCallback(async () => {
    if (!id) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const [restData, menuData] = await Promise.all([
        getRestaurantById(id),
        getRestaurantMenu(id),
      ]);
      setRestaurant(restData);
      setMenuItems(menuData);
      setSelectedCategory('All');
    } catch (err) {
      setRestaurant(null);
      setMenuItems([]);
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to load restaurant menu.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void loadRestaurantAndMenu();
  }, [loadRestaurantAndMenu]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(menuItems.map((item) => item.category)));
    return ['All', ...unique];
  }, [menuItems]);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return menuItems;
    return menuItems.filter((item) => item.category === selectedCategory);
  }, [menuItems, selectedCategory]);

  if (isLoading) {
    return (
      <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center text-sm text-[var(--color-text-secondary)] shadow-[var(--shadow-card)]">
        Loading restaurant menu...
      </section>
    );
  }

  if (errorMessage || !restaurant) {
    return (
      <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center shadow-[var(--shadow-card)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-soft-red)] text-[var(--color-primary)]">
          {errorMessage ? (
            <AlertCircle className="h-5 w-5" />
          ) : (
            <UtensilsCrossed className="h-5 w-5" />
          )}
        </div>
        <h1 className="mt-4 text-xl font-bold text-[var(--color-text-primary)]">
          {errorMessage ? 'Unable to load restaurant' : 'Restaurant not found'}
        </h1>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          {errorMessage ??
            'The restaurant you are looking for does not exist in our directory.'}
        </p>
        <div className="mt-5 flex justify-center gap-3">
          {errorMessage && (
            <button
              type="button"
              onClick={() => void loadRestaurantAndMenu()}
              className="rounded-[var(--radius-button)] border border-[var(--color-border)] px-4 py-2 text-sm font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-bg)]"
            >
              Try Again
            </button>
          )}
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Restaurants
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <Link
          to="/restaurants"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Restaurants
        </Link>
      </div>

      <section className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="bg-[var(--color-soft-red)] md:col-span-5">
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="aspect-[16/10] h-full w-full object-cover md:aspect-[4/3]"
            />
          </div>

          <div className="space-y-4 p-6 md:col-span-7 md:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-soft-red)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                <Star className="h-3.5 w-3.5 fill-current" />
                {Number(restaurant.rating).toFixed(1)}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                Est. {restaurant.delivery_time}
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                {restaurant.name}
              </h1>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)] sm:text-base">
                {restaurant.cuisine_type}
              </p>
            </div>

            <p className="text-xs text-[var(--color-text-secondary)]">
              {restaurant.description ||
                'Menu items and prices in Bangladeshi Taka (BDT).'}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="menu-heading" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2
              id="menu-heading"
              className="text-xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-2xl"
            >
              Menu
            </h2>
            <span className="text-xs font-medium text-[var(--color-text-secondary)]">
              {visibleItems.length} items
            </span>
          </div>

          <div
            role="group"
            aria-label="Filter menu by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              restaurantId={restaurant.slug}
              restaurantName={restaurant.name}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
