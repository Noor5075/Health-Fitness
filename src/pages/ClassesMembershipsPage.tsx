import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/src/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/src/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import { ClassCard } from '@/src/components/ClassCard';
import { PricingCard } from '@/src/components/PricingCard';
import { PageTransition } from '@/src/components/PageTransition';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import {
  DAYS_OF_WEEK,
  FEATURED_CLASSES,
  HEALTHY_MEALS,
  MEMBERSHIP_PLANS,
  PT_PACKAGES,
  WEEKLY_SCHEDULE,
  type DayOfWeek,
} from '@/src/data/clubData';

interface ClassesMembershipsPageProps {
  initialSection?: 'classes' | 'memberships';
}

export function ClassesMembershipsPage({
  initialSection = 'classes',
}: ClassesMembershipsPageProps) {
  usePageMeta(
    initialSection === 'memberships'
      ? {
          title: 'Membership Plans & Pricing | FitLife Riyadh',
          description:
            'Compare FitLife Riyadh memberships from Day Pass (SAR 60) to Annual (SAR 3,400) and Premium Annual (SAR 5,200), plus personal training and healthy meals.',
        }
      : {
          title: 'Classes, Schedule & Memberships | FitLife Riyadh',
          description:
            'Browse the Saturday-to-Friday FitLife class timetable, drop-in rates, membership plans, personal training packages, and macro-counted healthy meals.',
        }
  );

  const [selectedDay, setSelectedDay] = useState<'All' | DayOfWeek>('All');
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>('All');
  const [selectedMealCategory, setSelectedMealCategory] = useState<string>('All');

  useEffect(() => {
    if (initialSection === 'memberships') {
      const el = document.getElementById('memberships');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [initialSection]);

  const filteredSchedule = useMemo(() => {
    return WEEKLY_SCHEDULE.filter((session) => {
      const matchesDay = selectedDay === 'All' || session.day === selectedDay;
      const matchesClass =
        selectedClassFilter === 'All' || session.className === selectedClassFilter;
      return matchesDay && matchesClass;
    });
  }, [selectedDay, selectedClassFilter]);

  const mealCategories = ['All', 'High Protein', 'Balanced Bowl', 'Light & Fresh', 'Recovery Shake'];

  const filteredMeals = useMemo(() => {
    if (selectedMealCategory === 'All') return HEALTHY_MEALS;
    return HEALTHY_MEALS.filter((meal) => meal.category === selectedMealCategory);
  }, [selectedMealCategory]);

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="bg-navy-900 text-white py-14 lg:py-18 border-b border-navy-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-emerald-400">Training &amp; Access</p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Classes &amp; Memberships
            </h1>
            <p className="text-base leading-relaxed text-slate-300">
              Explore our Saturday-to-Friday group schedule, transparent membership tiers, 1-on-1
              personal training packages, and macro-counted meals from the FitLife Fuel Bar.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {[
              { label: 'Weekly Schedule', href: '#schedule' },
              { label: 'Drop-In Classes', href: '#classes' },
              { label: 'Membership Plans', href: '#memberships' },
              { label: 'Personal Training', href: '#personal-training' },
              { label: 'Healthy Meal Menu', href: '#meals' },
            ].map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="inline-flex h-9 items-center rounded-lg border border-navy-700 bg-navy-800/80 px-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-500/60 hover:text-white whitespace-nowrap shrink-0"
              >
                {anchor.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Class Schedule */}
      <section id="schedule" className="scroll-mt-20 bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-1.5">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
                Weekly Class Schedule
              </h2>
              <p className="text-sm text-muted-foreground">
                Saturday to Friday · Times listed in Riyadh local time (AST).
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <label htmlFor="class-filter" className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                Filter class
              </label>
              <select
                id="class-filter"
                value={selectedClassFilter}
                onChange={(e) => setSelectedClassFilter(e.target.value)}
                className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="All">All classes</option>
                {FEATURED_CLASSES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Tabs
            value={selectedDay}
            onValueChange={(value) => setSelectedDay(value as 'All' | DayOfWeek)}
          >
            <TabsList aria-label="Filter schedule by day of week">
              <TabsTrigger value="All">All Days</TabsTrigger>
              {DAYS_OF_WEEK.map((day) => (
                <TabsTrigger key={day} value={day}>
                  {day.slice(0, 3)}
                  <span className="hidden xl:inline">{day.slice(3)}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <Card className="overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/70">
                <TableRow className="hover:bg-transparent">
                  <TableHead>Day</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Coach</TableHead>
                  <TableHead>Wing / Studio</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSchedule.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="py-10 text-center text-muted-foreground">
                      No sessions match this filter. Try selecting another day or class.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredSchedule.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell className="font-medium text-foreground whitespace-nowrap">
                        {session.day}
                      </TableCell>
                      <TableCell className="tabular-nums whitespace-nowrap font-medium text-foreground">
                        {session.time}
                      </TableCell>
                      <TableCell className="font-semibold text-foreground whitespace-nowrap">
                        {session.className}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">{session.instructor}</TableCell>
                      <TableCell className="whitespace-nowrap">{session.wing}</TableCell>
                      <TableCell className="tabular-nums whitespace-nowrap">
                        {session.duration}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">{session.level}</TableCell>
                      <TableCell className="text-right">
                        <Button asChild variant="outline" size="sm">
                          <Link
                            to="/assistant"
                            state={{
                              prefill: `I would like to book ${session.className} on ${session.day} at ${session.time} (${session.wing}) with ${session.instructor}.`,
                            }}
                          >
                            Book via AI Assistant
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </Card>
        </div>
      </section>

      {/* Drop-In Classes */}
      <section id="classes" className="scroll-mt-20 bg-muted py-16 lg:py-20 border-t border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
              Signature Drop-In Classes
            </h2>
            <p className="text-sm text-muted-foreground">
              Pay per session or join free with qualifying membership plans.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_CLASSES.map((fitnessClass) => (
              <ClassCard key={fitnessClass.id} fitnessClass={fitnessClass} />
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section id="memberships" className="scroll-mt-20 bg-background py-16 lg:py-20 border-t border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Pricing in SAR
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Membership Plans
            </h2>
            <p className="text-base text-muted-foreground">
              All memberships include access to the main floor, dedicated women’s wing (for female
              members), heated pool, sauna, steam room, and free underground parking.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MEMBERSHIP_PLANS.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Personal Training Packages */}
      <section
        id="personal-training"
        className="scroll-mt-20 bg-muted py-16 lg:py-20 border-t border-border/70"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              1-on-1 Coaching
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
              Personal Training Packages
            </h2>
            <p className="text-base text-muted-foreground">
              Work directly with a certified male or female coach on a plan tailored to your goals,
              schedule, and injury history.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PT_PACKAGES.map((pkg) => (
              <Card key={pkg.id} className="flex h-full flex-col hover:border-emerald-500/40 hover:shadow-md">
                <CardHeader className="gap-2 p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
                    <span>{pkg.sessions} Sessions</span>
                    <span>{pkg.validity}</span>
                  </div>
                  <CardTitle className="text-xl">{pkg.name}</CardTitle>
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="font-display text-3xl font-bold tabular-nums text-foreground">
                      SAR {pkg.priceSar.toLocaleString('en-US')}
                    </span>
                    <span className="text-xs text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">
                      SAR {pkg.perSessionSar} / session
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                    {pkg.description}
                  </p>
                </CardHeader>
                <CardContent className="flex-1 px-6 pb-6 pt-0">
                  <ul className="space-y-2.5 border-t border-border/70 pt-4 text-sm">
                    {pkg.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0">
                  <Button asChild variant="navy" className="w-full justify-between">
                    <Link
                      to="/assistant"
                      state={{
                        prefill: `I would like to book the ${pkg.name} personal training package (${pkg.sessions} sessions, SAR ${pkg.priceSar.toLocaleString('en-US')}).`,
                      }}
                    >
                      <span>Book via AI Assistant</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Healthy Meal Menu */}
      <section id="meals" className="scroll-mt-20 bg-background py-16 lg:py-20 border-t border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                FitLife Fuel Bar
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
                Healthy Meal Menu
              </h2>
              <p className="text-base text-muted-foreground">
                Freshly prepared meals with verified calories and protein so you can refuel right
                after your session. Pre-order through our AI assistant.
              </p>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter meals by category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-secondary p-1 w-fit max-w-full"
          >
            {mealCategories.map((category) => {
              const active = selectedMealCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedMealCategory(category)}
                  aria-pressed={active}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-background text-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredMeals.map((meal) => (
              <Card key={meal.id} className="flex h-full flex-col hover:border-emerald-500/40 hover:shadow-md">
                <CardContent className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                      <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                      {meal.category}
                    </span>
                    <span className="font-semibold text-foreground tabular-nums">
                      SAR {meal.priceSar}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {meal.name}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {meal.description}
                  </p>

                  <dl className="mt-auto grid grid-cols-4 gap-2 border-t border-border/70 pt-4 text-center tabular-nums">
                    <div>
                      <dt className="text-[11px] text-muted-foreground">Calories</dt>
                      <dd className="text-sm font-semibold text-foreground">{meal.calories}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-muted-foreground">Protein</dt>
                      <dd className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                        {meal.protein}g
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-muted-foreground">Carbs</dt>
                      <dd className="text-sm font-semibold text-foreground">{meal.carbs}g</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-muted-foreground">Fats</dt>
                      <dd className="text-sm font-semibold text-foreground">{meal.fats}g</dd>
                    </div>
                  </dl>
                </CardContent>
                <CardFooter className="border-t border-border/70 px-6 py-4">
                  <Button asChild variant="outline" size="sm" className="w-full justify-between">
                    <Link
                      to="/assistant"
                      state={{
                        prefill: `I would like to order ${meal.name} (${meal.calories} kcal, ${meal.protein}g protein, SAR ${meal.priceSar}) from the FitLife Fuel Bar.`,
                      }}
                    >
                      <span>Book via AI Assistant</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
