// ============================================
// UI Component — Recommendation Card (Home)
// ============================================

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DISMISS_REASONS, type RecommendationItem } from '@/types/recommendations';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface RecommendationCardProps {
  item: RecommendationItem;
  onDismiss?: (reviewId: string, reason: 'not_interested' | 'already_read' | 'irrelevant') => void;
  variant?: 'home' | 'detail';
}

const categoryLabels: Record<string, string> = {
  game: 'Games',
  hardware: 'Hardware',
  amazon: 'Hardware',
  movie: 'Filme',
  series: 'Serien',
};

export function RecommendationCard({ item, onDismiss, variant = 'home' }: RecommendationCardProps) {
  const review = item.review;
  const reason = item.reason;
  const reviewHref = `/reviews/${review.slug}`;

  return (
    <article className={cn(
      'group relative bg-card border border-border rounded-xl overflow-hidden shadow-sm transition-all duration-200',
      'hover:shadow-md hover:border-primary/50',
      variant === 'home' ? 'flex flex-col h-full' : 'w-72 flex-shrink-0'
    )}>
      {/* Thumbnail */}
      <div className="relative aspect-video bg-muted overflow-hidden">
        <Link href={reviewHref} className="block w-full h-full" tabIndex={-1} aria-hidden="true">
          {review.images.length > 0 ? (
            <Image
              src={review.images[0]}
              alt=""
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </Link>

        {/* Category Badge */}
        <span className="pointer-events-none absolute top-2 left-2 px-2 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
          {categoryLabels[review.category] ?? review.category}
        </span>

        {/* Score Badge */}
        <span className="pointer-events-none absolute bottom-2 left-2 px-2 py-1 text-xs font-bold bg-foreground/85 text-background rounded-full tabular-nums">
          {review.score}
        </span>

        {onDismiss && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="absolute bottom-2 right-2 z-10 inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/90 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label={`Empfehlung ausblenden: ${review.title}`}
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {DISMISS_REASONS.map((r) => (
                <DropdownMenuItem key={r.value} onSelect={() => onDismiss(review.id, r.value)}>
                  {r.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* Content */}
      <div className={cn('p-3 flex flex-col', variant === 'home' ? 'flex-1' : '')}>
        <h3 className="font-semibold text-foreground line-clamp-2 mb-2">
          <Link href={reviewHref} className="transition-colors group-hover:text-primary focus-visible:outline-none focus-visible:underline">
            {review.title}
          </Link>
        </h3>

        {/* Reason Badge */}
        <div className="mb-2">
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5" aria-hidden="true" />
            {reason.label}
          </span>
        </div>

        {variant === 'home' && review.metaDescription && (
          <p className="text-sm text-muted-foreground line-clamp-2 flex-1 mb-2">
            {review.metaDescription}
          </p>
        )}

        {/* Meta Info */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-auto pt-2 border-t border-border">
          {review.releaseDate && (
            <time dateTime={review.releaseDate.toISOString().split('T')[0]}>
              {new Date(review.releaseDate).getFullYear()}
            </time>
          )}
          {review.userRatingAvg !== null && review.userRatingAvg !== undefined && review.userRatingCount && review.userRatingCount > 0 && (
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3 text-warning fill-current" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {review.userRatingAvg.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
