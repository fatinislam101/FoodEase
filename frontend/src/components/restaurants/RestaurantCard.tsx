import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Star } from 'lucide-react';
import type { Restaurant } from '../../types/restaurant';

interface RestaurantCardProps {
  restaurant: Pick<
    Restaurant,
    'slug' | 'name' | 'image' | 'cuisine_type' | 'rating' | 'delivery_time'
  >;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link
      to={`/restaurants/${restaurant.slug}`}
      className="group block overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-primary)]/40 hover:shadow-[var(--shadow-card-hover)]"
    >
      <div className="overflow-hidden bg-[var(--color-soft-red)]">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-103"
        />
      </div>

      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-primary)]">
              {restaurant.name}
            </h2>
            <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">
              {restaurant.cuisine_type}
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--color-soft-red)] px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
            <Star className="h-3.5 w-3.5 fill-current" />
            {Number(restaurant.rating).toFixed(1)}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[var(--color-primary)]" />
            Est. {restaurant.delivery_time}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-primary)]">
            View Menu
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
