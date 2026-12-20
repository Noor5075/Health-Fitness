import { useLocation } from 'react-router-dom';
import { ChatWindow } from '@/src/components/ChatWindow';
import { PageTransition } from '@/src/components/PageTransition';
import { usePageMeta } from '@/src/hooks/usePageMeta';

interface AssistantLocationState {
  prefill?: string;
}

export function AssistantPage() {
  usePageMeta({
    title: 'AI Assistant | FitLife Health & Wellness Club',
    description:
      'Chat 24/7 with the FitLife AI Assistant to check opening hours, membership prices, class schedules, BMI, and book sessions in Riyadh.',
  });

  const location = useLocation();
  const state = location.state as AssistantLocationState | null;

  return (
    <PageTransition>
      <section className="bg-background py-3 sm:py-5">
        <div className="mx-auto max-w-4xl px-3 sm:px-6 lg:px-8">
          <div className="h-[calc(100dvh-5.75rem)] sm:h-[calc(100dvh-6.75rem)] min-h-[480px]">
            <ChatWindow initialPrefill={state?.prefill} />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
