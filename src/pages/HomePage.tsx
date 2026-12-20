import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Car,
  Flame,
  MessageSquare,
  ShieldCheck,
  Snowflake,
  Waves,
  Wind,
} from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { ClassCard } from '@/src/components/ClassCard';
import { PricingCard } from '@/src/components/PricingCard';
import { MediaImage } from '@/src/components/MediaImage';
import { PageTransition } from '@/src/components/PageTransition';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import {
  CLUB_IMAGES,
  CLUB_STATS,
  FACILITIES,
  FEATURED_CLASSES,
  MEMBERSHIP_PLANS,
  TESTIMONIALS,
} from '@/src/data/clubData';
import { cn } from '@/src/lib/utils';

const FACILITY_ICONS = {
  Waves,
  Flame,
  Wind,
  Snowflake,
  ShieldCheck,
  Car,
} as const;

const PREVIEW_PLAN_IDS = new Set(['monthly', 'quarterly', 'annual']);

export function HomePage() {
  usePageMeta({
    title: 'FitLife Health & Wellness Club | Gym & Wellness in Riyadh',
    description:
      'Train smarter and live healthier at FitLife on King Fahd Road, Al Olaya District, Riyadh. Group classes, heated lap pool, sauna, women’s wing, memberships, and 24/7 AI assistant.',
  });

  const previewPlans = MEMBERSHIP_PLANS.filter((plan) => PREVIEW_PLAN_IDS.has(plan.id));

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0">
          <MediaImage
            src={CLUB_IMAGES.hero}
            alt="Interior of FitLife Health and Wellness Club in Riyadh featuring strength racks, cardio machines, and floor-to-ceiling windows"
            fallbackLabel="FitLife Riyadh"
            priority
            containerClassName="h-full w-full"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-navy-950/25"
          />
        </div>

        <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:min-h-[620px] lg:px-8 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm font-medium text-emerald-400">
              King Fahd Road, Al Olaya District · Riyadh
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.1rem)] font-bold leading-[1.06] tracking-tight text-white">
              Train Smarter. Live Healthier.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              A disciplined gym and thermal recovery club built for busy Riyadh schedules. Join
              coach-led classes, swim in a heated 25-meter pool, or train in our dedicated women’s
              wing — with instant 24/7 booking.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button asChild size="lg">
                <Link to="/memberships">
                  Join Now
                  <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="lg">
                <Link to="/assistant">
                  <MessageSquare className="h-4.5 w-4.5" aria-hidden="true" />
                  Talk to our AI Assistant
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section aria-label="Club highlights" className="bg-navy-950 text-white border-t border-navy-800">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-navy-800">
            {CLUB_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={cn('space-y-1', idx > 0 && 'lg:pl-8', idx < 3 && 'lg:pr-8')}
              >
                <dt className="font-display text-3xl font-bold tracking-tight text-emerald-400 sm:text-4xl tabular-nums">
                  {stat.value}
                </dt>
                <dd className="text-sm font-semibold text-white">{stat.label}</dd>
                <dd className="text-xs text-slate-400 leading-relaxed">{stat.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured Classes */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Group Studios
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Featured Classes
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Drop in for a single session or bundle unlimited classes with your membership. Every
                class is capped for real coaching attention.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/classes">
                View Weekly Schedule
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {FEATURED_CLASSES.map((fitnessClass, index) => (
              <ClassCard
                key={fitnessClass.id}
                fitnessClass={fitnessClass}
                className={cn(
                  index < 2 ? 'lg:col-span-3' : 'lg:col-span-2',
                  index === 4 && 'md:col-span-2 lg:col-span-2'
                )}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us / Facilities */}
      <section className="bg-muted py-20 lg:py-24 border-y border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  Why Choose FitLife
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Built for Training and Recovery Under One Roof
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Skip juggling multiple studios. Move directly from the lifting floor to the heated
                  pool, thermal suite, or shaded parking garage in minutes.
                </p>
              </div>
              <MediaImage
                src={CLUB_IMAGES.pool}
                alt="FitLife indoor heated lap pool and glass-fronted cedar sauna rooms"
                fallbackLabel="Thermal & Pool Sanctuary"
                containerClassName="aspect-16/10 w-full flex-1 rounded-xl lg:aspect-auto lg:min-h-[300px]"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 content-center">
              {FACILITIES.map((facility) => {
                const Icon = FACILITY_ICONS[facility.icon];
                return (
                  <div
                    key={facility.id}
                    className="space-y-2.5 border-t border-border pt-5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {facility.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {facility.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Member Stories
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Trusted by Members Across Riyadh
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-6 sm:p-7"
              >
                <blockquote className="text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border/70 pt-4">
                  <p className="font-display text-sm font-semibold text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                  <p className="mt-0.5 text-xs text-emerald-700 dark:text-emerald-400">
                    {item.tenure}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Preview */}
      <section className="bg-muted py-20 lg:py-24 border-t border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Memberships
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Straightforward Plans, No Hidden Fees
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Start with a SAR 60 day pass or lock in lower monthly rates with quarterly,
                half-yearly, and annual memberships.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/memberships">
                Compare All 6 Plans
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {previewPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-navy-900 px-7 py-12 text-white sm:px-12 lg:flex-row lg:items-center lg:py-16">
            <div className="max-w-xl space-y-3">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to start training at FitLife?
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Ask our AI assistant for today’s open class spots, calculate your daily calorie and
                protein targets, or book a club tour on King Fahd Road in under a minute.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Button asChild size="lg">
                <Link to="/assistant" state={{ prefill: 'I would like to book a club tour and learn about memberships.' }}>
                  Book via AI Assistant
                  <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="lg">
                <Link to="/contact">Contact Front Desk</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
