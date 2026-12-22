import { ArrowRight, Sparkles } from 'lucide-react';
import { FoodEaseLogo } from '../common/FoodEaseLogo';

export function AiAssistantSection() {
  return (
    <section
      aria-labelledby="ai-assistant-heading"
      className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] sm:p-10"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <FoodEaseLogo size="sm" showWordmark={false} />
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-soft-red)] px-3.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
              <Sparkles className="h-3.5 w-3.5" />
              FoodEase AI Assistant
            </div>
          </div>

          <h2
            id="ai-assistant-heading"
            className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
          >
            Personalized meal recommendations, built around your preferences.
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            Not sure what to order? The FoodEase AI Assistant learns your favorite flavors,
            dietary preferences, and BDT budget to suggest dishes and restaurants in seconds.
          </p>
        </div>

        <div className="flex lg:col-span-4 lg:justify-end">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('foodease:open-assistant'))}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] sm:w-auto"
          >
            <Sparkles className="h-4 w-4" />
            Explore AI Assistant
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
