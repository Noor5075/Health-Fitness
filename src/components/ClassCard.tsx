import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { MediaImage } from '@/src/components/MediaImage';
import type { FitnessClass } from '@/src/data/clubData';
import { cn } from '@/src/lib/utils';

interface ClassCardProps {
  fitnessClass: FitnessClass;
  showBookButton?: boolean;
  className?: string;
}

export function ClassCard({
  fitnessClass,
  showBookButton = true,
  className,
}: ClassCardProps) {
  const bookingPrompt = `I would like to book the ${fitnessClass.name} class (${fitnessClass.duration}, SAR ${fitnessClass.priceSar} drop-in).`;

  return (
    <Card
      className={cn(
        'group flex h-full flex-col overflow-hidden hover:border-emerald-500/50 hover:shadow-md dark:hover:border-emerald-500/40',
        className
      )}
    >
      <MediaImage
        src={fitnessClass.image}
        alt={fitnessClass.imageAlt}
        fallbackLabel={fitnessClass.name}
        containerClassName="aspect-4/3 w-full shrink-0"
        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />

      <CardContent className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted-foreground tabular-nums">
          <span>{fitnessClass.duration}</span>
          <span aria-hidden="true">·</span>
          <span>{fitnessClass.level}</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
            SAR {fitnessClass.priceSar} drop-in
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
          {fitnessClass.name}
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {fitnessClass.description}
        </p>

        <p className="mt-auto pt-2 text-xs text-muted-foreground">
          Coach {fitnessClass.instructor} <span aria-hidden="true">·</span> {fitnessClass.studio}
        </p>
      </CardContent>

      {showBookButton && (
        <CardFooter className="border-t border-border/70 px-6 py-4">
          <Button asChild variant="outline" size="sm" className="w-full justify-between">
            <Link to="/assistant" state={{ prefill: bookingPrompt }}>
              <span>Book via AI Assistant</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
