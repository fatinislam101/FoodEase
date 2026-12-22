interface FoodEaseLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'inverse';
  showWordmark?: boolean;
}

const ICON_SIZES = {
  sm: 'h-8 w-8',
  md: 'h-9 w-9',
  lg: 'h-11 w-11',
};

const TEXT_SIZES = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-2xl',
};

export function FoodEaseLogo({
  size = 'md',
  variant = 'default',
  showWordmark = true,
}: FoodEaseLogoProps) {
  const isInverse = variant === 'inverse';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`${ICON_SIZES[size]} shrink-0`}
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={isInverse ? '#FFFFFF' : '#E85D5D'}
        />
        <circle
          cx="32"
          cy="18"
          r="3.5"
          fill={isInverse ? '#E85D5D' : '#FFFFFF'}
        />
        <path
          d="M16 39C16 29.6112 23.1634 22 32 22C40.8366 22 48 29.6112 48 39H16Z"
          fill={isInverse ? '#E85D5D' : '#FFFFFF'}
        />
        <path
          d="M23 35C23.8 30.5 27.4 27.5 32 27.5"
          stroke={isInverse ? '#FFFFFF' : '#E85D5D'}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect
          x="13"
          y="43"
          width="38"
          height="4.5"
          rx="2.25"
          fill={isInverse ? '#E85D5D' : '#FFFFFF'}
        />
      </svg>

      {showWordmark && (
        <span
          className={`${TEXT_SIZES[size]} font-bold tracking-tight ${
            isInverse ? 'text-white' : 'text-[var(--color-text-primary)]'
          }`}
        >
          Food
          <span className={isInverse ? 'text-[var(--color-soft-red)]' : 'text-[var(--color-primary)]'}>
            Ease
          </span>
        </span>
      )}
    </span>
  );
}
