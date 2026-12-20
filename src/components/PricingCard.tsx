import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import type { MembershipPlan } from '@/src/data/clubData';
import { cn } from '@/src/lib/utils';

interface PricingCardProps {
  plan: MembershipPlan;
  className?: string;
}

export function PricingCard({ plan, className }: PricingCardProps) {
  const formattedPrice = plan.priceSar.toLocaleString('en-US');
  const bookingPrompt = `I would like to sign up for the ${plan.name} membership plan (SAR ${formattedPrice} ${plan.billingCycle}).`;

  return (
    <Card
      className={cn(
        'flex h-full flex-col transition-all duration-200',
        plan.featured
          ? 'border-emerald-600 bg-navy-900 text-white shadow-lg shadow-navy-950/15 dark:border-emerald-400 dark:bg-navy-800'
          : 'hover:border-emerald-500/40 hover:shadow-md',
        className
      )}
    >
      <CardHeader className="gap-3 p-6">
        <div className="flex items-baseline justify-between gap-2">
          <h3
            className={cn(
              'font-display text-xl font-semibold tracking-tight',
              plan.featured ? 'text-white' : 'text-foreground'
            )}
          >
            {plan.name}
          </h3>
          {plan.label && (
            <span
              className={cn(
                'text-xs font-semibold whitespace-nowrap shrink-0',
                plan.featured
                  ? 'text-emerald-400'
                  : 'text-emerald-700 dark:text-emerald-400'
              )}
            >
              {plan.label}
            </span>
          )}
        </div>

        <div className="flex items-baseline gap-2 pt-1">
          <span
            className={cn(
              'font-display text-4xl font-bold tracking-tight tabular-nums',
              plan.featured ? 'text-white' : 'text-foreground'
            )}
          >
            SAR {formattedPrice}
          </span>
          <span
            className={cn(
              'text-sm',
              plan.featured ? 'text-slate-300' : 'text-muted-foreground'
            )}
          >
            {plan.billingCycle}
          </span>
        </div>

        <p
          className={cn(
            'text-xs font-medium tabular-nums min-h-[1rem]',
            plan.featured ? 'text-emerald-300' : 'text-emerald-700 dark:text-emerald-400'
          )}
        >
          {plan.effectiveMonthly ?? 'Single-visit flexible entry'}
        </p>

        <p
          className={cn(
            'text-sm leading-relaxed',
            plan.featured ? 'text-slate-300' : 'text-muted-foreground'
          )}
        >
          {plan.summary}
        </p>
      </CardHeader>

      <CardContent className="flex-1 px-6 pb-6 pt-0">
        <ul
          className={cn(
            'space-y-2.5 border-t pt-5 text-sm',
            plan.featured ? 'border-navy-700' : 'border-border/70'
          )}
        >
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check
                className={cn(
                  'mt-0.5 h-4 w-4 shrink-0',
                  plan.featured ? 'text-emerald-400' : 'text-emerald-600 dark:text-emerald-400'
                )}
                aria-hidden="true"
              />
              <span className={plan.featured ? 'text-slate-200' : 'text-foreground/90'}>
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="px-6 pb-6 pt-0">
        <Button
          asChild
          variant={plan.featured ? 'default' : 'navy'}
          className="w-full justify-between"
        >
          <Link to="/assistant" state={{ prefill: bookingPrompt }}>
            <span>Book via AI Assistant</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
