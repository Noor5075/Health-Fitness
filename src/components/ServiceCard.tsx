import {
  AlertCircle,
  Calculator,
  Calendar,
  CheckCircle2,
  Database,
  HeartPulse,
  Loader2,
  Mail,
  Search,
  Sheet,
} from 'lucide-react';
import { Card, CardContent } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import type { McpService } from '@/src/data/clubData';

const ICON_MAP = {
  Database,
  Sheet,
  Mail,
  Calendar,
  Calculator,
  Search,
  HeartPulse,
} as const;

export type McpConnectionState = 'connected' | 'offline' | 'checking';

interface ServiceCardProps {
  service: McpService;
  status?: McpConnectionState;
}

export function ServiceCard({ service, status = 'connected' }: ServiceCardProps) {
  const Icon = ICON_MAP[service.icon];

  return (
    <Card className="flex h-full flex-col hover:border-emerald-500/40 hover:shadow-md">
      <CardContent className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900/5 text-navy-900 dark:bg-emerald-500/15 dark:text-emerald-400">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>

          {status === 'checking' ? (
            <Badge variant="secondary">
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              Checking
            </Badge>
          ) : status === 'offline' ? (
            <Badge
              variant="outline"
              className="border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/60 dark:text-amber-300"
            >
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Offline
            </Badge>
          ) : (
            <Badge variant="connected">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Connected
            </Badge>
          )}
        </div>

        <div className="space-y-1">
          <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
            {service.name}
          </h3>
          <p className="text-xs font-medium text-muted-foreground">{service.provider}</p>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
      </CardContent>
    </Card>
  );
}
