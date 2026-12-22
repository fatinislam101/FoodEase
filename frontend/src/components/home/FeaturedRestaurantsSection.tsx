import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FEATURED_RESTAURANTS } from '../../data/homeData';
import { RestaurantCard } from '../restaurants/RestaurantCard';

export function FeaturedRestaurantsSection() {
  return (
    <section aria-labelledby="restaurants-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="restaurants-heading"
            className="text-xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-2xl"
          >
            Featured Restaurants
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Popular local kitchens loved for quality and consistency.
          </p>
        </div>

        <Link
          to="/restaurants"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-hover)]"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_RESTAURANTS.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={{
              slug: restaurant.id,
              name: restaurant.name,
              image: restaurant.image,
              cuisine_type: restaurant.cuisine,
              rating: String(restaurant.rating),
              delivery_time: restaurant.deliveryTime,
            }}
          />
        ))}
      </div>
    </section>
  );
}
