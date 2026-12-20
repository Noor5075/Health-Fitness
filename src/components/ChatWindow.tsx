import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertCircle,
  RotateCcw,
  SendHorizontal,
  User,
} from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import {
  CHAT_API_ENDPOINT,
  CHAT_MESSAGES_STORAGE_KEY,
  CHAT_REQUEST_TIMEOUT_MS,
  CHAT_SESSION_STORAGE_KEY,
} from '@/src/config/chat';
import { CHAT_GREETING, QUICK_CHAT_SUGGESTIONS } from '@/src/data/clubData';
import { cn } from '@/src/lib/utils';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  content: string;
  timestamp: string;
  failedPrompt?: string;
}

interface ChatWindowProps {
  initialPrefill?: string;
  className?: string;
}

function generateUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const rand = (Math.random() * 16) | 0;
    const val = char === 'x' ? rand : (rand & 0x3) | 0x8;
    return val.toString(16);
  });
}

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function createGreetingMessage(): ChatMessage {
  return {
    id: generateUuid(),
    role: 'assistant',
    content: CHAT_GREETING,
    timestamp: new Date().toISOString(),
  };
}

function getOrCreateSessionId(): string {
  try {
    const existing = window.localStorage.getItem(CHAT_SESSION_STORAGE_KEY);
    if (existing && existing.trim().length > 0) return existing;
    const fresh = generateUuid();
    window.localStorage.setItem(CHAT_SESSION_STORAGE_KEY, fresh);
    return fresh;
  } catch {
    return generateUuid();
  }
}

function loadStoredMessages(): ChatMessage[] {
  try {
    const raw = window.localStorage.getItem(CHAT_MESSAGES_STORAGE_KEY);
    if (!raw) return [createGreetingMessage()];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Never restore old transient error bubbles across reloads.
      const cleaned = (parsed as ChatMessage[]).filter(
        (m) => m && typeof m === 'object' && m.role !== 'error'
      );
      if (cleaned.length > 0) {
        return cleaned;
      }
    }
  } catch {
    // Ignore malformed stored history.
  }
  return [createGreetingMessage()];
}

function extractReplyText(payload: unknown): string | null {
  const record = Array.isArray(payload) ? payload[0] : payload;
  if (record && typeof record === 'object') {
    const obj = record as Record<string, unknown>;
    const candidate = obj.output ?? obj.text ?? obj.message;
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      return candidate.trim();
    }
  }
  if (typeof payload === 'string' && payload.trim().length > 0) {
    return payload.trim();
  }
  return null;
}

export function ChatWindow({ initialPrefill, className }: ChatWindowProps) {
  const [sessionId, setSessionId] = useState<string>(getOrCreateSessionId);
  const [messages, setMessages] = useState<ChatMessage[]>(loadStoredMessages);
  const [input, setInput] = useState<string>(initialPrefill ?? '');
  const [isLoading, setIsLoading] = useState(false);

  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const activeAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (initialPrefill && initialPrefill.trim().length > 0) {
      setInput(initialPrefill);
      textareaRef.current?.focus();
    }
  }, [initialPrefill]);

  useEffect(() => {
    try {
      const persistable = messages.filter((m) => m.role !== 'error');
      window.localStorage.setItem(CHAT_MESSAGES_STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // Ignore storage write errors.
    }
  }, [messages]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  useEffect(() => {
    return () => {
      activeAbortRef.current?.abort();
    };
  }, []);

  const sendMessage = useCallback(
    async (rawText: string, options?: { skipUserBubble?: boolean; replaceErrorId?: string }) => {
      const trimmed = rawText.trim();
      if (!trimmed || isLoading) return;

      if (!options?.skipUserBubble) {
        const userMsg: ChatMessage = {
          id: generateUuid(),
          role: 'user',
          content: trimmed,
          timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, userMsg]);
        setInput('');
      } else if (options.replaceErrorId) {
        setMessages((prev) => prev.filter((m) => m.id !== options.replaceErrorId));
      }

      setIsLoading(true);
      const controller = new AbortController();
      activeAbortRef.current = controller;
      const timeoutId = window.setTimeout(() => controller.abort(), CHAT_REQUEST_TIMEOUT_MS);

      try {
        const response = await fetch(CHAT_API_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            sessionId,
            chatInput: trimmed,
          }),
          signal: controller.signal,
        });

        const contentType = response.headers.get('content-type') ?? '';
        let parsed: unknown = null;
        let rawText = '';

        if (contentType.includes('application/json')) {
          parsed = await response.json();
        } else {
          rawText = await response.text();
          try {
            parsed = JSON.parse(rawText);
          } catch {
            parsed = null;
          }
        }

        if (!response.ok) {
          const errObj =
            parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
          const serverError =
            typeof errObj?.error === 'string'
              ? errObj.error
              : `Request failed with status ${response.status}.`;
          const serverHint = typeof errObj?.hint === 'string' ? errObj.hint : '';
          const combined = serverHint ? `${serverError} ${serverHint}` : serverError;

          setMessages((prev) => [
            ...prev,
            {
              id: generateUuid(),
              role: 'error',
              content: combined,
              timestamp: new Date().toISOString(),
              failedPrompt: trimmed,
            },
          ]);
          return;
        }

        const reply = extractReplyText(parsed ?? rawText);

        setMessages((prev) => [
          ...prev,
          {
            id: generateUuid(),
            role: 'assistant',
            content:
              reply ??
              'Thanks for your message. I received a response from the server, but it did not contain any displayable text.',
            timestamp: new Date().toISOString(),
          },
        ]);
      } catch (err) {
        const isTimeout = err instanceof DOMException && err.name === 'AbortError';
        const friendlyMessage = isTimeout
          ? 'The assistant took longer than 60 seconds to respond. Please check your connection and try again.'
          : 'We could not reach the FitLife assistant right now. Please check your connection and try again.';

        setMessages((prev) => [
          ...prev,
          {
            id: generateUuid(),
            role: 'error',
            content: friendlyMessage,
            timestamp: new Date().toISOString(),
            failedPrompt: trimmed,
          },
        ]);
      } finally {
        window.clearTimeout(timeoutId);
        activeAbortRef.current = null;
        setIsLoading(false);
        textareaRef.current?.focus();
      }
    },
    [isLoading, sessionId]
  );

  const handleNewChat = () => {
    activeAbortRef.current?.abort();
    setIsLoading(false);
    const freshSession = generateUuid();
    setSessionId(freshSession);
    try {
      window.localStorage.setItem(CHAT_SESSION_STORAGE_KEY, freshSession);
    } catch {
      // Ignore storage write errors.
    }
    setMessages([createGreetingMessage()]);
    setInput('');
    textareaRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  return (
    <div
      className={cn(
        'flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm',
        className
      )}
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between gap-4 border-b border-navy-800 bg-navy-900 px-5 py-4 text-white">
        <div className="flex items-center gap-3 min-w-0">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-navy-950">
            <Activity className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-300 ring-2 ring-navy-900"
            />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-base font-semibold leading-tight text-white truncate">
              FitLife Assistant
            </h1>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-300">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400"
              />
              <span>Online</span>
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outlineLight"
          size="sm"
          onClick={handleNewChat}
          aria-label="Start a new chat"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          New chat
        </Button>
      </div>

      {/* Messages Area */}
      <div
        ref={messagesContainerRef}
        role="log"
        aria-live="polite"
        aria-label="Chat conversation"
        className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 space-y-5 bg-muted/40"
      >
        {messages.map((message) => {
          const isUser = message.role === 'user';
          const isError = message.role === 'error';

          return (
            <div
              key={message.id}
              className={cn(
                'flex items-end gap-2.5',
                isUser ? 'justify-end' : 'justify-start'
              )}
            >
              {!isUser && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full mb-5',
                    isError
                      ? 'bg-rose-600/15 text-rose-600 dark:text-rose-400'
                      : 'bg-navy-900 text-emerald-400 dark:bg-navy-700'
                  )}
                >
                  {isError ? (
                    <AlertCircle className="h-4 w-4" />
                  ) : (
                    <Activity className="h-4 w-4" strokeWidth={2.3} />
                  )}
                </span>
              )}

              <div
                className={cn(
                  'flex max-w-[85%] flex-col gap-1 sm:max-w-[75%]',
                  isUser ? 'items-end' : 'items-start'
                )}
              >
                <div
                  className={cn(
                    'rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words',
                    isUser &&
                      'rounded-br-sm bg-emerald-600 text-white dark:bg-emerald-500 dark:text-navy-950 font-medium',
                    message.role === 'assistant' &&
                      'rounded-bl-sm bg-slate-800 text-slate-100 dark:bg-navy-800 dark:text-slate-100',
                    isError &&
                      'rounded-bl-sm border border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                  )}
                >
                  <p>{message.content}</p>
                  {isError && message.failedPrompt && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        void sendMessage(message.failedPrompt!, {
                          skipUserBubble: true,
                          replaceErrorId: message.id,
                        })
                      }
                      className="mt-3 h-8 border-rose-300 bg-white text-rose-800 hover:bg-rose-100 dark:border-rose-800 dark:bg-navy-900 dark:text-rose-200 dark:hover:bg-rose-900/40"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Retry
                    </Button>
                  )}
                </div>
                <time
                  dateTime={message.timestamp}
                  className="px-1 text-[11px] text-muted-foreground tabular-nums"
                >
                  {formatTime(message.timestamp)}
                </time>
              </div>

              {isUser && (
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 mb-5"
                >
                  <User className="h-4 w-4" />
                </span>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-end gap-2.5 justify-start" aria-label="Assistant is typing">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-emerald-400 dark:bg-navy-700"
            >
              <Activity className="h-4 w-4" strokeWidth={2.3} />
            </span>
            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-slate-800 px-4 py-3.5 dark:bg-navy-800">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-typing-dot-1" />
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-typing-dot-2" />
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-typing-dot-3" />
              <span className="sr-only">FitLife Assistant is typing a reply</span>
            </div>
          </div>
        )}

      </div>

      {/* Quick Suggestions & Input */}
      <div className="border-t border-border bg-card px-4 py-3.5 sm:px-6 space-y-3">
        <div
          role="group"
          aria-label="Quick suggestions"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {QUICK_CHAT_SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              disabled={isLoading}
              onClick={() => void sendMessage(suggestion)}
              className="inline-flex h-8 items-center whitespace-nowrap shrink-0 rounded-full border border-border bg-secondary/70 px-3.5 text-xs font-medium text-foreground transition-colors hover:border-emerald-500/50 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 cursor-pointer"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-end gap-2.5">
          <label htmlFor="chat-input" className="sr-only">
            Message FitLife Assistant
          </label>
          <textarea
            ref={textareaRef}
            id="chat-input"
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder="Ask about classes, prices, BMI, or booking..."
            className="min-h-[46px] max-h-36 flex-1 resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring disabled:opacity-60"
          />
          <Button
            type="submit"
            size="icon"
            disabled={isLoading || input.trim().length === 0}
            aria-label="Send message"
            className="h-[46px] w-[46px] shrink-0 rounded-xl"
          >
            <SendHorizontal className="h-4.5 w-4.5" aria-hidden="true" />
          </Button>
        </form>
        <p className="text-[11px] text-muted-foreground">
          Press Enter to send, Shift + Enter for a new line.
        </p>
      </div>
    </div>
  );
}
