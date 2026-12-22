interface FoodEaseAiIconProps {
  className?: string;
}

export function FoodEaseAiIcon({ className = 'h-7 w-7' }: FoodEaseAiIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Serving cloche dome */}
      <circle cx="30" cy="18" r="3" fill="currentColor" />
      <path
        d="M15 39C15 29.8 21.7 22.5 30 22.5C38.3 22.5 45 29.8 45 39H15Z"
        fill="currentColor"
      />
      {/* Plate / tray base */}
      <rect x="12" y="43" width="36" height="4.2" rx="2.1" fill="currentColor" />
      {/* AI 4-point sparkle accent */}
      <path
        d="M50 11L51.9 16.1L57 18L51.9 19.9L50 25L48.1 19.9L43 18L48.1 16.1L50 11Z"
        fill="currentColor"
      />
    </svg>
  );
}
