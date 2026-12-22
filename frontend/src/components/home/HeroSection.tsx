import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, Search, ShieldCheck } from 'lucide-react';
import { HERO_IMAGE } from '../../data/homeData';
import { FoodEaseLogo } from '../common/FoodEaseLogo';

const QUICK_CRAVINGS = ['Biriyani', 'Kabab', 'Burgers'];

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/restaurants?q=${encodeURIComponent(trimmed)}` : '/restaurants');
  };

  return (
    <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] sm:p-10 lg:p-12">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-soft-red)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--color-primary)]">
            <FoodEaseLogo size="sm" showWordmark={false} />
            <span>Freshly curated for your cravings</span>
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-[var(--color-text-primary)] sm:text-4xl lg:text-5xl">
            Your favorite local meals,{' '}
            <span className="text-[var(--color-primary)]">delivered with ease.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)]">
            Browse popular Bangladeshi kitchens, explore curated menus in BDT, and get
            personalized meal ideas tailored to your taste.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[var(--color-text-secondary)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Kacchi, Kabab, Takeout, Chillox..."
                aria-label="Search food or restaurants"
                className="w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] py-3 pl-10 pr-4 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              Find Food
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-medium text-[var(--color-text-secondary)]">
              Popular:
            </span>
            {QUICK_CRAVINGS.map((term) => (
              <Link
                key={term}
                to={`/restaurants?q=${encodeURIComponent(term)}`}
                className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-soft-red)] hover:text-[var(--color-primary)]"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-soft-red)]">
            <img
              src={HERO_IMAGE}
              alt="Freshly plated gourmet meal with seasonal ingredients"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/10] lg:aspect-[4/4]"
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-xs shadow-sm sm:absolute sm:bottom-4 sm:left-4 sm:right-4 sm:mt-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-text-primary)]">
              <Clock className="h-4 w-4 text-[var(--color-primary)]" />
              20–35 min est. delivery
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-[var(--color-text-secondary)]">
              <ShieldCheck className="h-4 w-4 text-[var(--color-primary)]" />
              Curated menus
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
