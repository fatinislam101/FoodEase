import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Search, UtensilsCrossed } from 'lucide-react';
import { RestaurantCard } from '../components/restaurants/RestaurantCard';
import { getRestaurants } from '../services/restaurantService';
import type { Restaurant } from '../types/restaurant';

const CUISINE_FILTERS = [
  'All',
  'Biriyani',
  'Kabab',
  'Burgers',
  'Pizza',
  'Fried Chicken',
  'Thai',
] as const;

export function RestaurantsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCuisine, setSelectedCuisine] = useState<string>('All');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  const fetchRestaurants = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await getRestaurants({
        search: searchQuery.trim() || undefined,
        cuisine: selectedCuisine !== 'All' ? selectedCuisine : undefined,
      });
      setRestaurants(data);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to load restaurants.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery, selectedCuisine]);

  useEffect(() => {
    void fetchRestaurants();
  }, [fetchRestaurants]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim()) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center rounded-full bg-[var(--color-soft-red)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
              Bangladesh Dining Directory
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
              Restaurants
            </h1>
            <p className="text-sm text-[var(--color-text-secondary)] sm:text-base">
              Explore popular local restaurants and browse their menus in Bangladeshi
              Taka (BDT).
            </p>
          </div>

          {!isLoading && !errorMessage && (
            <span className="text-xs font-medium text-[var(--color-text-secondary)]">
              Showing {restaurants.length} {restaurants.length === 1 ? 'restaurant' : 'restaurants'}
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-secondary)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search restaurant or cuisine..."
              aria-label="Search restaurants"
              className="w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] py-2.5 pl-10 pr-4 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by cuisine"
            className="flex flex-wrap gap-2"
          >
            {CUISINE_FILTERS.map((filter) => {
              const isActive = selectedCuisine === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedCuisine(filter)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {isLoading ? (
        <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center text-sm text-[var(--color-text-secondary)] shadow-[var(--shadow-card)]">
          Loading restaurants...
        </section>
      ) : errorMessage ? (
        <section
          role="alert"
          className="rounded-[var(--radius-card)] border border-[var(--color-primary)]/30 bg-[var(--color-soft-red)] p-8 text-center"
        >
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--color-primary)]">
            <AlertCircle className="h-5 w-5" />
          </div>
          <p className="mt-3 text-sm font-medium text-[var(--color-primary-hover)]">
            {errorMessage}
          </p>
          <button
            type="button"
            onClick={() => void fetchRestaurants()}
            className="mt-4 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            Try Again
          </button>
        </section>
      ) : restaurants.length > 0 ? (
        <section
          aria-label="Restaurant results"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </section>
      ) : (
        <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center shadow-[var(--shadow-card)]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-soft-red)] text-[var(--color-primary)]">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <h2 className="mt-3 text-base font-semibold text-[var(--color-text-primary)]">
            No matching restaurants found
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Try clearing your search or choosing another cuisine filter.
          </p>
          <button
            type="button"
            onClick={() => {
              handleSearchChange('');
              setSelectedCuisine('All');
            }}
            className="mt-4 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            Clear Filters
          </button>
        </section>
      )}
    </div>
  );
}
