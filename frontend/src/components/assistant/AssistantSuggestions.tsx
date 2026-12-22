const SUGGESTION_CHIPS = [
  'Find Biriyani',
  'Show Burgers',
  'Recommend food under ৳300',
  'Compare Sultan\'s Dine & Kacchi Bhai',
] as const;

interface AssistantSuggestionsProps {
  onSelect: (suggestion: string) => void;
  disabled?: boolean;
}

export function AssistantSuggestions({
  onSelect,
  disabled = false,
}: AssistantSuggestionsProps) {
  return (
    <div aria-label="Quick suggestions" className="flex flex-wrap gap-1.5">
      {SUGGESTION_CHIPS.map((chip) => (
        <button
          key={chip}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(chip)}
          className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-soft-red)] hover:text-[var(--color-primary)] disabled:opacity-50"
        >
          {chip}
        </button>
      ))}
    </div>
  );
}
