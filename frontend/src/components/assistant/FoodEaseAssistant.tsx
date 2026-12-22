import { useCallback, useEffect, useState } from 'react';
import { sendAssistantMessage } from '../../services/assistantService';
import type { ChatMessage } from '../../types/assistant';
import { AssistantChatWindow } from './AssistantChatWindow';
import { FoodEaseAiIcon } from './FoodEaseAiIcon';

const INITIAL_WELCOME_MESSAGE =
  "Hi! I'm FoodEase AI. Looking for something delicious today? I can help you discover restaurants, explore menus, and find your next favourite meal!";

function formatMessageTime(date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: INITIAL_WELCOME_MESSAGE,
      timestamp: formatMessageTime(),
    },
  ];
}

export function FoodEaseAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(createInitialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener('foodease:open-assistant', handleOpenEvent);
    return () => {
      window.removeEventListener('foodease:open-assistant', handleOpenEvent);
    };
  }, []);

  const handleSendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || isTyping) return;

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        sender: 'user',
        text,
        timestamp: formatMessageTime(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInputValue('');
      setIsTyping(true);

      try {
        const res = await sendAssistantMessage(text);
        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          sender: 'assistant',
          text: res.reply,
          recommendations: res.recommendations,
          timestamp: formatMessageTime(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        const errorMsg: ChatMessage = {
          id: `assistant-err-${Date.now()}`,
          sender: 'assistant',
          text:
            err instanceof Error
              ? err.message
              : 'Unable to reach FoodEase AI right now.',
          timestamp: formatMessageTime(),
          isError: true,
        };
        setMessages((prev) => [...prev, errorMsg]);
      } finally {
        setIsTyping(false);
      }
    },
    [isTyping]
  );

  return (
    <>
      {isOpen ? (
        <AssistantChatWindow
          messages={messages}
          inputValue={inputValue}
          isTyping={isTyping}
          onInputChange={setInputValue}
          onSendMessage={(text) => void handleSendMessage(text)}
          onMinimize={() => setIsOpen(false)}
          onClose={() => setIsOpen(false)}
        />
      ) : (
        <div className="group fixed bottom-5 right-4 z-40 sm:bottom-6 sm:right-6">
          <span
            role="tooltip"
            className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-[var(--color-text-primary)] px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 sm:block"
          >
            Ask FoodEase AI
          </span>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            title="Ask FoodEase AI"
            aria-label="Ask FoodEase AI"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-lg ring-4 ring-[var(--color-bg)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-primary-hover)] hover:shadow-xl focus:outline-none focus-visible:ring-[var(--color-soft-red)]"
          >
            <FoodEaseAiIcon className="h-8 w-8" />
          </button>
        </div>
      )}
    </>
  );
}
