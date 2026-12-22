import { Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { POPULAR_DISHES } from '../../data/homeData';
import { RESTAURANTS } from '../../data/restaurantsData';
import { formatBDT } from '../../utils/currency';

export function PopularDishesSection() {
  const { addToCart } = useCart();

  const handleAddPopularDish = (dish: (typeof POPULAR_DISHES)[number]) => {
    const matchedRestaurant = RESTAURANTS.find((r) => r.name === dish.restaurant);
    addToCart({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      restaurantId: matchedRestaurant?.id ?? dish.restaurant.toLowerCase().replace(/\s+/g, '-'),
      restaurantName: dish.restaurant,
    });
  };

  return (
    <section aria-labelledby="dishes-heading" className="space-y-6">
      <div>
        <h2
          id="dishes-heading"
          className="text-xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-2xl"
        >
          Popular Dishes
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          Customer favorites ordered fresh every day.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {POPULAR_DISHES.map((dish) => (
          <article
            key={dish.id}
            className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]"
          >
            <div className="overflow-hidden bg-[var(--color-soft-red)]">
              <img
                src={dish.image}
                alt={dish.name}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-103"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                  {dish.name}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                  {dish.restaurant}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-3">
                <span className="text-base font-bold text-[var(--color-text-primary)]">
                  {formatBDT(dish.price)}
                </span>

                <button
                  type="button"
                  onClick={() => handleAddPopularDish(dish)}
                  aria-label={`Add ${dish.name} to cart`}
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-button)] bg-[var(--color-soft-red)] px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Cart
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
