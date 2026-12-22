import { Link } from 'react-router-dom';
import { ArrowRight, Tag } from 'lucide-react';

export function PromoBannerSection() {
  return (
    <section
      aria-label="Featured promotion"
      className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-soft-red)] px-6 py-5 sm:px-8 sm:py-6"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5 sm:items-center">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-button)] bg-[var(--color-primary)] text-white">
            <Tag className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[var(--color-text-primary)] sm:text-lg">
              Craving Kacchi, Kabab, or Smash Burgers tonight?
            </h2>
            <p className="text-xs text-[var(--color-text-secondary)] sm:text-sm">
              Explore Dhaka&apos;s favorite kitchens with transparent BDT pricing and quick
              cuisine filtering.
            </p>
          </div>
        </div>

        <Link
          to="/restaurants"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
        >
          Browse All Kitchens
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
