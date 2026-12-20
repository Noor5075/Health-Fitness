import { Link, useLocation } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';

export function FloatingChatButton() {
  const { pathname } = useLocation();

  if (pathname === '/assistant') {
    return null;
  }

  return (
    <Link
      to="/assistant"
      aria-label="Open FitLife AI Assistant"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 items-center gap-2.5 rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white shadow-lg shadow-navy-950/20 transition-all duration-150 hover:bg-emerald-500 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:bg-emerald-500 dark:text-navy-950 dark:hover:bg-emerald-400"
    >
      <MessageSquare className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">AI Assistant</span>
    </Link>
  );
}
