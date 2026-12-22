import { Link } from 'react-router-dom';
import { FOOD_CATEGORIES } from '../../data/homeData';

export function CategorySection() {
  return (
    <section aria-labelledby="categories-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2
            id="categories-heading"
            className="text-xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-2xl"
          >
            Explore by Category
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Pick a craving to browse curated dishes near you.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {FOOD_CATEGORIES.map((category) => (
          <Link
            key={category.id}
            to={`/restaurants?q=${encodeURIComponent(category.name)}`}
            className="group block rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-primary)]/40 hover:shadow-[var(--shadow-card-hover)]"
          >
            <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-soft-red)]">
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-primary)]">
              {category.name}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
              {category.itemCount}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
