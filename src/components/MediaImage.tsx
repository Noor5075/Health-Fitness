import { useState } from 'react';
import { Dumbbell } from 'lucide-react';
import { Skeleton } from '@/src/components/ui/skeleton';
import { cn } from '@/src/lib/utils';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function MediaImage({
  src,
  alt,
  className,
  containerClassName,
  fallbackLabel,
  priority = false,
}: MediaImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-slate-100 dark:bg-navy-800',
        containerClassName
      )}
    >
      {!loaded && !failed && (
        <Skeleton
          aria-hidden="true"
          className="absolute inset-0 h-full w-full rounded-none"
        />
      )}

      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy-900 via-navy-800 to-emerald-950 p-6 text-center text-white/80"
        >
          <Dumbbell className="h-8 w-8 text-emerald-400" aria-hidden="true" />
          <span className="font-display text-sm font-semibold">
            {fallbackLabel ?? 'FitLife Club'}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-300',
            loaded ? 'opacity-100' : 'opacity-0',
            className
          )}
        />
      )}
    </div>
  );
}
