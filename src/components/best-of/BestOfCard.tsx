"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Award, TrendingUp, ExternalLink } from "lucide-react";
import { ScoreBlock } from "@/components/shared/ScoreBlock";
import { getCategoryStyle, getScoreColor } from "@/lib/review-category";
import type { BestOfReview } from "@/lib/best-of";

interface BestOfCardProps {
  review: BestOfReview;
  rank?: number;
  isEn?: boolean;
}

export function BestOfCard({ review, rank, isEn = false }: BestOfCardProps) {
  const style = getCategoryStyle(review.category);
  const scoreColor = getScoreColor(review.score);

  return (
    <Link
      href={`/reviews/${review.slug}`}
      className="group block"
      aria-label={`${review.title}, ${review.score} von 100`}
    >
      <article
        className="spotlight-card review-card flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card"
        style={{ "--cat": style.color } as React.CSSProperties}
      >
        <div className="relative aspect-[16/9] w-full bg-muted overflow-hidden shine">
          {review.images?.[0] ? (
            <Image
              src={review.images[0]}
              alt={review.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 motion-reduce:transition-none img-bw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted">
              <span className="text-muted-foreground text-xs font-medium">Kein Bild</span>
            </div>
          )}
          <span
            className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold"
            style={{ background: style.color }}
          >
            {style.label}
          </span>
          {rank && rank <= 3 && (
            <span className="absolute top-3 left-3 z-20 inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500/90 text-amber-900 text-xs font-bold">
              {rank}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4">
          {rank && rank > 3 && (
            <span className="font-serif text-[1.5rem] font-semibold text-muted-foreground/40 font-variant-numeric tabular-nums">
              {String(rank).padStart(2, "0")}
            </span>
          )}
          <div className="flex items-baseline justify-between gap-2">
            <span
              className="kicker text-[0.6875rem] font-medium"
              style={{ color: style.color }}
            >
              {style.label}
            </span>
            <div
              className="score-ring"
              style={{
                "--score-target": `${Math.max(0, Math.min(100, review.score))}%`,
                "--ring-color": scoreColor,
                width: "44px",
                height: "44px",
                animationPlayState: "running",
              } as React.CSSProperties}
            >
              <div className="score-ring-inner">
                <span
                  className="text-xs font-bold tabular-nums leading-none"
                  style={{ color: scoreColor }}
                >
                  {review.score}
                </span>
              </div>
            </div>
          </div>

          <h3 className="review-title-underline font-serif text-xl font-semibold leading-snug line-clamp-2 transition-colors group-hover:text-primary">
            {review.title}
          </h3>

          {review.pros.length > 0 && (
            <div className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
              <Star className="size-3.5" aria-hidden="true" />
              <span className="truncate font-medium">{review.pros[0]}</span>
            </div>
          )}

          <div className="mt-auto flex items-baseline gap-2 border-t border-border pt-3 text-sm">
            <time dateTime={review.createdAt.toISOString()} className="text-muted-foreground tabular-nums">
              {new Date(review.createdAt).toLocaleDateString("de-DE", { year: "numeric", month: "long", day: "numeric" })}
            </time>
            <span className="text-xs font-medium text-primary ml-auto flex items-center gap-1">
              Weiterlesen
              <ExternalLink className="size-3.5" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

interface BestOfCardListProps {
  review: BestOfReview;
  rank?: number;
  isEn?: boolean;
}

export function BestOfCardList({ review, rank, isEn = false }: BestOfCardListProps) {
  const style = getCategoryStyle(review.category);
  const scoreColor = getScoreColor(review.score);

  return (
    <Link href={`/reviews/${review.slug}`} className="group flex gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-accent/30 transition-all">
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
        {review.images?.[0] ? (
          <Image src={review.images[0]} alt={review.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-muted-foreground text-xs">Kein Bild</span>
          </div>
        )}
        {rank && rank <= 3 && (
          <span className="absolute -top-2 -left-2 z-10 inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500 text-amber-900 text-xs font-bold">
            {rank}
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="kicker text-xs font-medium" style={{ color: style.color }}>
              {style.label}
            </span>
            {rank && rank > 3 && (
              <span className="font-serif text-lg font-semibold text-muted-foreground/40">{String(rank).padStart(2, "0")}</span>
            )}
          </div>
          <h3 className="font-serif text-lg font-semibold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {review.title}
          </h3>
          <div className="flex items-center gap-1 mt-2">
            <span className="text-xs font-bold tabular-nums" style={{ color: scoreColor }}>
              {review.score}
            </span>
            <span className="text-xs text-muted-foreground">/100</span>
            <div className="ml-2 w-24 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${review.score}%`, backgroundColor: scoreColor }}
              />
            </div>
          </div>
        </div>
        {review.pros.length > 0 && (
          <p className="text-xs text-green-600 dark:text-green-400 line-clamp-1 flex items-center gap-1">
            <Star className="size-3" aria-hidden="true" />
            {review.pros[0]}
          </p>
        )}
      </div>
    </Link>
  );
}