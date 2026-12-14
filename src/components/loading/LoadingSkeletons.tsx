"use client";

import { Skeleton } from "@/components/ui/skeleton";

/**
 * Generic page skeleton for list pages (reviews, news, series, etc.)
 */
export function ListPageSkeleton({
  titleLines = 2,
  itemCount = 6,
  columns = { base: 1, md: 2, lg: 3, xl: 3 },
  showSidebar = false,
}: {
  titleLines?: number;
  itemCount?: number;
  columns?: { base: number; md: number; lg: number; xl?: number };
  showSidebar?: boolean;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      <div className="space-y-2">
        {[...Array(titleLines)].map((_, i) => (
          <Skeleton key={i} className={`h-8 w-${i === 0 ? "1/3" : "1/4"}`} />
        ))}
      </div>

      <div
        className={`grid gap-6 ${
          columns.base === 1
            ? ""
            : `grid-cols-${columns.base} md:grid-cols-${columns.md} lg:grid-cols-${columns.lg}`
        }`}
      >
        {[...Array(itemCount)].map((_, i) => (
          <article key={i} className="space-y-3">
            <Skeleton className="aspect-[16/9] w-full rounded-lg" />
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-full" />
          </article>
        ))}
      </div>
    </div>
  );
}

/**
 * Skeleton for review detail page
 */
export function ReviewDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      {/* Hero skeleton */}
      <div className="grid gap-8 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-6">
          <Skeleton className="aspect-[16/9] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-1/4" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
          </div>
          <div className="space-y-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar skeleton */}
        <aside className="space-y-6">
          <div className="space-y-4 p-4 border border-border rounded-xl bg-card">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-12 w-full rounded" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
          <div className="space-y-4 p-4 border border-border rounded-xl bg-card">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-8 w-full rounded" />
            <Skeleton className="h-8 w-full rounded" />
            <Skeleton className="h-8 w-full rounded" />
          </div>
          <div className="space-y-4 p-4 border border-border rounded-xl bg-card">
            <Skeleton className="h-6 w-1/2" />
            <div className="space-y-2">
              <Skeleton className="h-10 w-full rounded" />
              <Skeleton className="h-10 w-full rounded" />
            </div>
          </div>
        </aside>
      </div>

      {/* Comments section skeleton */}
      <div className="space-y-6 pt-8 border-t border-border">
        <Skeleton className="h-6 w-1/4" />
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-4 p-4 border border-border rounded-xl">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton for article/news detail page
 */
export function ArticleDetailSkeleton() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <Skeleton className="h-5 w-1/3" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-5 w-1/2" />
      <Skeleton className="aspect-[16/9] w-full rounded-xl" />
      <div className="space-y-4">
        {[...Array(8)].map((_, i) => (
          <Skeleton key={i} className="h-6 w-full" />
        ))}
      </div>
    </article>
  );
}

/**
 * Skeleton for search results page
 */
export function SearchResultsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-10 w-full max-w-md rounded-lg" />
      </div>

      <div className="space-y-4">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="flex gap-4 p-4 border border-border rounded-xl hover:bg-accent/30 transition-colors"
          >
            <Skeleton className="size-20 rounded-lg flex-shrink-0" />
            <div className="flex-1 min-w-0 space-y-2">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2 text-muted-foreground" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Skeleton for forum/thread list
 */
export function ForumListSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      <Skeleton className="h-8 w-1/3" />
      <div className="space-y-3">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 p-4 border border-border rounded-xl bg-card"
          >
            <Skeleton className="size-10 rounded-full" />
            <div className="flex-1 min-w-0 space-y-1">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2 text-muted-foreground" />
            </div>
            <Skeleton className="h-4 w-16 text-muted-foreground" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Skeleton for profile page
 */
export function ProfileSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-6 p-6 border border-border rounded-xl bg-card">
        <Skeleton className="size-24 rounded-xl flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-1/2 text-muted-foreground" />
          <Skeleton className="h-4 w-1/4 text-muted-foreground" />
          <div className="flex gap-2 pt-2">
            <Skeleton className="h-8 w-20 rounded" />
            <Skeleton className="h-8 w-20 rounded" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="p-4 border border-border rounded-xl bg-card text-center">
            <Skeleton className="h-10 w-1/2 mx-auto" />
            <Skeleton className="h-4 w-1/3 mx-auto mt-1 text-muted-foreground" />
          </div>
        ))}
      </div>

      {/* Reviews/Activity */}
      <div className="space-y-6">
        <Skeleton className="h-6 w-1/4" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <article key={i} className="space-y-3">
              <Skeleton className="aspect-[16/9] w-full rounded-lg" />
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton for tools/generator pages
 */
export function ToolPageSkeleton() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-8">
      <div className="text-center space-y-2">
        <Skeleton className="h-8 w-1/3 mx-auto" />
        <Skeleton className="h-5 w-1/2 mx-auto" />
      </div>

      <div className="space-y-6 border border-border rounded-xl p-6 bg-card">
        <Skeleton className="h-6 w-1/2" />
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-5 w-1/4" />
              <Skeleton className="h-10 w-full rounded" />
            </div>
          ))}
        </div>
        <Skeleton className="h-10 w-full rounded mt-6" />
      </div>
    </div>
  );
}

/**
 * Full-width skeleton for dashboard/admin pages
 */
export function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-10 w-32 rounded" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="p-6 border border-border rounded-xl bg-card">
            <Skeleton className="h-4 w-1/3 text-muted-foreground" />
            <Skeleton className="h-12 w-1/2 mt-2" />
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <Skeleton className="h-6 w-1/4" />
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                {[...Array(5)].map((_, i) => (
                  <th key={i} className="text-left p-4">
                    <Skeleton className="h-4 w-3/4" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(5)].map((_, row) => (
                <tr key={row}>
                  {[...Array(5)].map((_, col) => (
                    <td key={col} className="p-4">
                      <Skeleton className="h-4 w-3/4" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/**
 * Minimal skeleton for simple pages
 */
export function SimplePageSkeleton({ lines = 4 }: { lines?: number }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-4">
      {[...Array(lines)].map((_, i) => (
        <Skeleton key={i} className={`h-6 w-${i === 0 ? "1/3" : "full"}`} />
      ))}
    </div>
  );
}