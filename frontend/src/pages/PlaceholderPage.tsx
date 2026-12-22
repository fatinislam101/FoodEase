import { FoodEaseLogo } from '../components/common/FoodEaseLogo';

interface PlaceholderPageProps {
  title: string;
  description: string;
  showLogo?: boolean;
}

export function PlaceholderPage({
  title,
  description,
  showLogo = false,
}: PlaceholderPageProps) {
  return (
    <section className="mx-auto max-w-xl rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-card)]">
      {showLogo && (
        <div className="mb-5">
          <FoodEaseLogo size="lg" />
        </div>
      )}
      <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
        {title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        {description}
      </p>
    </section>
  );
}
