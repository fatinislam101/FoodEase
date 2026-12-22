import { Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import type { MenuItem } from '../../types/restaurant';
import { formatBDT } from '../../utils/currency';

interface MenuItemCardProps {
  item: MenuItem;
  restaurantId: string;
  restaurantName: string;
}

export function MenuItemCard({
  item,
  restaurantId,
  restaurantName,
}: MenuItemCardProps) {
  const { addToCart } = useCart();
  const numericPrice = Number(item.price);

  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative overflow-hidden bg-[var(--color-soft-red)]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-103"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[var(--color-surface)]/95 px-2.5 py-0.5 text-xs font-medium text-[var(--color-text-primary)] shadow-sm">
          {item.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
            {item.name}
          </h3>
          <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
            {item.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-3">
          <span className="text-base font-bold text-[var(--color-text-primary)]">
            {formatBDT(numericPrice)}
          </span>

          <button
            type="button"
            onClick={() =>
              addToCart({
                id: item.slug || String(item.id),
                name: item.name,
                price: numericPrice,
                image: item.image,
                restaurantId,
                restaurantName,
              })
            }
            aria-label={`Add ${item.name} to cart`}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-button)] bg-[var(--color-soft-red)] px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
