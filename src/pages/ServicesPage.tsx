import { Fragment, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Bot,
  CheckCircle2,
  MessageSquare,
  RefreshCw,
  Server,
  Wrench,
} from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent } from '@/src/components/ui/card';
import { ServiceCard, type McpConnectionState } from '@/src/components/ServiceCard';
import { BmiCalculator } from '@/src/components/BmiCalculator';
import { PageTransition } from '@/src/components/PageTransition';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { MCP_SERVICES, type McpService } from '@/src/data/clubData';
import { MCP_STATUS_ENDPOINT } from '@/src/config/chat';

interface McpStatusPayload {
  connected: boolean;
  serverName: string | null;
  serverVersion: string | null;
  tools: Array<{ name: string; description: string }>;
  checkedAt: string;
  error?: string;
}

const FLOW_STEPS = [
  {
    step: '01',
    title: 'Customer message',
    description: 'You ask a question or request a booking in the chat.',
    icon: MessageSquare,
  },
  {
    step: '02',
    title: 'AI Agent',
    description: 'Understands intent and picks the right club tool.',
    icon: Bot,
  },
  {
    step: '03',
    title: 'MCP Server',
    description: 'Routes the request through a standardized protocol.',
    icon: Server,
  },
  {
    step: '04',
    title: 'Tools',
    description: 'Reads schedules, saves details, calculates, or books.',
    icon: Wrench,
  },
  {
    step: '05',
    title: 'Reply',
    description: 'Returns a clear answer and triggers confirmations.',
    icon: CheckCircle2,
  },
] as const;

export function ServicesPage() {
  usePageMeta({
    title: 'Smart Services (MCP) & BMI Calculator | FitLife Riyadh',
    description:
      'Discover how the FitLife AI assistant connects to Knowledge Base, Google Sheets, Gmail, Google Calendar, Calculator, Tavily, and WHO/Wikipedia via MCP.',
  });

  const [mcpStatus, setMcpStatus] = useState<McpStatusPayload | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  const loadMcpStatus = useCallback(async (forceRefresh = false) => {
    setIsChecking(true);
    try {
      const url = forceRefresh ? `${MCP_STATUS_ENDPOINT}?refresh=1` : MCP_STATUS_ENDPOINT;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as McpStatusPayload;
      setMcpStatus(data);
    } catch {
      setMcpStatus({
        connected: false,
        serverName: null,
        serverVersion: null,
        tools: [],
        checkedAt: new Date().toISOString(),
        error: 'Unable to check the n8n MCP server right now.',
      });
    } finally {
      setIsChecking(false);
    }
  }, []);

  useEffect(() => {
    void loadMcpStatus(false);
  }, [loadMcpStatus]);

  const getServiceStatus = (service: McpService): McpConnectionState => {
    if (isChecking && !mcpStatus) return 'checking';
    if (!mcpStatus?.connected) return 'offline';
    const liveNames = new Set(mcpStatus.tools.map((t) => t.name));
    return service.mcpTools.some((toolName) => liveNames.has(toolName))
      ? 'connected'
      : 'offline';
  };

  const liveToolCount = mcpStatus?.connected ? mcpStatus.tools.length : 0;

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-navy-900 text-white py-14 lg:py-18 border-b border-navy-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm font-medium text-emerald-400">Model Context Protocol</p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Our Smart Services, powered by MCP
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300">
                Our AI assistant connects to these tools through the Model Context Protocol (MCP) to
                help you instantly.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {mcpStatus && !isChecking && (
                <p className="text-xs font-medium text-slate-300 tabular-nums">
                  {mcpStatus.connected
                    ? `${liveToolCount} live tools active`
                    : 'MCP server unreachable'}
                </p>
              )}
              <Button
                type="button"
                variant="outlineLight"
                size="sm"
                onClick={() => void loadMcpStatus(true)}
                disabled={isChecking}
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isChecking ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                {isChecking ? 'Checking' : 'Refresh status'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {mcpStatus?.error && !mcpStatus.connected && (
            <div
              role="status"
              className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200"
            >
              {mcpStatus.error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MCP_SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                status={getServiceStatus(service)}
              />
            ))}

            <Card className="flex h-full flex-col justify-between bg-navy-900 text-white border-navy-800">
              <CardContent className="flex flex-1 flex-col justify-between gap-6 p-6">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-emerald-400">All 7 tools in one chat</p>
                  <h2 className="font-display text-xl font-semibold text-white">
                    Try the Assistant Live
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-300">
                    Book classes, confirm sessions by email, check pricing, or calculate macros in a
                    single conversation.
                  </p>
                </div>
                <Button asChild className="w-full justify-between">
                  <Link to="/assistant">
                    <span>Open AI Assistant</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Flow Diagram */}
      <section className="bg-muted py-16 lg:py-20 border-y border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Architecture
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
              How it works
            </h2>
            <p className="text-base text-muted-foreground">
              Every message passes through a clean five-step flow so answers stay accurate and
              bookings happen automatically.
            </p>
          </div>

          <ol
            aria-label="MCP workflow steps"
            className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-2"
          >
            {FLOW_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = item.step === '03';
              return (
                <Fragment key={item.step}>
                  <li
                    className={`flex-1 rounded-xl border p-5 transition-colors ${
                      isHighlighted
                        ? 'border-emerald-600 bg-navy-900 text-white dark:border-emerald-400 dark:bg-navy-800'
                        : 'border-border bg-card text-foreground'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          isHighlighted
                            ? 'bg-emerald-500 text-navy-950'
                            : 'bg-emerald-600/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`font-mono text-xs font-medium ${
                          isHighlighted ? 'text-emerald-400' : 'text-muted-foreground'
                        }`}
                      >
                        {item.step}.
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold">{item.title}</h3>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isHighlighted ? 'text-slate-300' : 'text-muted-foreground'
                      }`}
                    >
                      {item.description}
                    </p>
                  </li>

                  {idx < FLOW_STEPS.length - 1 && (
                    <li aria-hidden="true" className="flex items-center justify-center py-0.5 lg:px-1">
                      <ArrowRight className="hidden h-4 w-4 text-emerald-600 dark:text-emerald-400 lg:block" />
                      <ArrowDown className="h-4 w-4 text-emerald-600 dark:text-emerald-400 lg:hidden" />
                    </li>
                  )}
                </Fragment>
              );
            })}
          </ol>
        </div>
      </section>

      {/* BMI & Protein Calculator */}
      <section id="calculator" className="scroll-mt-20 bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <BmiCalculator />
          <p className="text-center text-xs text-muted-foreground">
            Information is general and not medical advice.
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
