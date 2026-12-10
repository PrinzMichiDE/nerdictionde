// ============================================
// UI Component — Recommendation Skeleton
// ============================================

import { cn } from '@/lib/utils';

export function RecommendationSkeleton({ className }: { className?: string } = {}) {
  return (
    <article className={cn(
      'bg-card rounded-xl overflow-hidden shadow-sm',
      'border border-border',
      'animate-pulse',
      className
    )}>
      {/* Thumbnail Skeleton */}
      <div className="relative aspect-video bg-muted overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-muted via-background to-muted animate-pulse" />
      </div>

      {/* Content Skeleton */}
      <div className="p-3 space-y-3">
        {/* Title Skeleton */}
        <div className="h-5 bg-muted rounded w-3/4" />
        <div className="h-5 bg-muted rounded w-1/2" />

        {/* Reason Badge Skeleton */}
        <div className="h-6 w-32 bg-muted rounded-full" />

        {/* Meta Description Skeleton */}
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-5/6" />
        </div>

        {/* Meta Info Skeleton */}
        <div className="flex items-center gap-3 pt-2 border-t border-border">
          <div className="h-4 w-16 bg-muted rounded" />
          <div className="h-4 w-24 bg-muted rounded flex items-center gap-1" />
        </div>
      </div>
    </article>
  );
}