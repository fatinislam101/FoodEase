import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ChatMessage } from '../../types/assistant';
import { formatBDT } from '../../utils/currency';
import { FoodEaseAiIcon } from './FoodEaseAiIcon';

interface AssistantMessageProps {
  message: ChatMessage;
  onNavigate?: () => void;
}

export function AssistantMessage({
  message,
  onNavigate,
}: AssistantMessageProps) {
  const isUser = message.sender === 'user';

  return (
    <div className={`flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
      <div
        className={`flex max-w-[88%] items-end gap-2 ${
          isUser ? 'flex-row-reverse' : 'flex-row'
        }`}
      >
        {!isUser && (
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-soft-red)] text-[var(--color-primary)]"
          >
            <FoodEaseAiIcon className="h-4.5 w-4.5" />
          </span>
        )}

        <div
          className={`rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
            isUser
              ? 'rounded-br-sm bg-[var(--color-primary)] text-white'
              : message.isError
                ? 'rounded-bl-sm border border-[var(--color-primary)]/30 bg-[var(--color-soft-red)] text-[var(--color-primary-hover)]'
                : 'rounded-bl-sm border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-[var(--shadow-card)]'
          }`}
        >
          <p className="whitespace-pre-line">{message.text}</p>

          {message.recommendations && message.recommendations.length > 0 && (
            <div className="mt-2.5 space-y-2">
              {message.recommendations.map((rec) => (
                <Link
                  key={`${rec.restaurant_id}-${rec.item_id}`}
                  to={`/restaurants/${rec.restaurant_slug || rec.restaurant_id}`}
                  onClick={onNavigate}
                  className="group flex items-center gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-2 transition-colors hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-soft-red)]/40"
                >
                  {rec.image && (
                    <img
                      src={rec.image}
                      alt={rec.item_name}
                      className="h-12 w-12 shrink-0 rounded-lg border border-[var(--color-border)] object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)]">
                      {rec.item_name}
                    </p>
                    <p className="truncate text-[11px] text-[var(--color-text-secondary)]">
                      {rec.restaurant_name}
                    </p>
                    <p className="text-xs font-bold text-[var(--color-primary)]">
                      {formatBDT(Number(rec.price))}
                    </p>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)] transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <span className="px-2 text-[10px] text-[var(--color-text-secondary)]">
        {message.timestamp}
      </span>
    </div>
  );
}
