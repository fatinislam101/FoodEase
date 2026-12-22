import { type FormEvent, type KeyboardEvent, useEffect, useRef } from 'react';
import { Minus, Send, X } from 'lucide-react';
import type { ChatMessage } from '../../types/assistant';
import { AssistantMessage } from './AssistantMessage';
import { AssistantSuggestions } from './AssistantSuggestions';
import { FoodEaseAiIcon } from './FoodEaseAiIcon';

interface AssistantChatWindowProps {
  messages: ChatMessage[];
  inputValue: string;
  isTyping: boolean;
  onInputChange: (value: string) => void;
  onSendMessage: (text: string) => void;
  onMinimize: () => void;
  onClose: () => void;
}

export function AssistantChatWindow({
  messages,
  inputValue,
  isTyping,
  onInputChange,
  onSendMessage,
  onMinimize,
  onClose,
}: AssistantChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const submitMessage = () => {
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;
    onSendMessage(trimmed);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitMessage();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitMessage();
    }
  };

  return (
    <section
      role="dialog"
      aria-label="FoodEase AI Assistant"
      className="fixed bottom-4 left-4 right-4 z-50 flex max-h-[min(550px,calc(100dvh-2rem))] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] shadow-xl sm:bottom-6 sm:left-auto sm:right-6 sm:w-[380px]"
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-3 bg-[var(--color-primary)] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--color-primary)] shadow-sm">
            <FoodEaseAiIcon className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-sm font-bold leading-tight">FoodEase AI</h2>
            <p className="text-[11px] text-[var(--color-soft-red)]">
              Your personal food assistant
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize assistant"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-[var(--color-primary-hover)] hover:text-white"
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-[var(--color-primary-hover)] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto px-3.5 py-4">
        {messages.map((msg) => (
          <AssistantMessage key={msg.id} message={msg} />
        ))}

        {isTyping && (
          <div className="flex items-center gap-2" aria-label="FoodEase AI is typing">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-soft-red)] text-[var(--color-primary)]">
              <FoodEaseAiIcon className="h-4.5 w-4.5" />
            </span>
            <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-primary)] [animation-delay:-0.2s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-primary)] [animation-delay:-0.1s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-primary)]" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 pt-2.5 pb-2">
        <AssistantSuggestions
          disabled={isTyping}
          onSelect={(suggestion) => onSendMessage(suggestion)}
        />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-3"
      >
        <textarea
          rows={1}
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about biriyani, burgers, ৳300..."
          aria-label="Ask FoodEase AI"
          className="max-h-24 min-w-0 flex-1 resize-none rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isTyping}
          aria-label="Send message"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-button)] bg-[var(--color-primary)] text-white transition-colors hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </section>
  );
}
