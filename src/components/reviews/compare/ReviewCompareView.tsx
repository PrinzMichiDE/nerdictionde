"use client";

import Link from "next/link";
import Image from "next/image";
import { Share2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreBlock } from "@/components/shared/ScoreBlock";
import { ReviewCompareSpecsTable } from "./ReviewCompareSpecsTable";
import { ReviewComparePriceChart } from "./ReviewComparePriceChart";
import { ReviewCompareVideos } from "./ReviewCompareVideos";
import { ReviewCompareGallery } from "./ReviewCompareGallery";
import { ReviewCompareScoreCompare } from "./ReviewCompareScoreCompare";
import type { ReviewShape, SpecRow, PricePoint, YouTubeVideo } from "@/lib/review-compare-types";

type ViewModel = {
  review: ReviewShape;
  style: { label: string; dot: string; color: string };
  verdict: string;
  formattedDate: string | null;
  specs: SpecRow[];
  priceHistory: PricePoint[];
  videos: YouTubeVideo[];
};

type ScoreCompare = {
  scores: number[];
  labels: string[];
  average: number | null;
  diffs: number[];
};

export function ReviewCompareView({
  reviews,
  allSpecLabels,
  scoreCompare,
  compareUrl,
  shareTitle,
  shareDescription,
}: {
  reviews: ViewModel[];
  allSpecLabels: string[];
  scoreCompare: ScoreCompare;
  compareUrl: string;
  shareTitle: string;
  shareDescription: string;
  shareImage?: string;
}) {
  const gridCols = reviews.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3";

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : compareUrl;
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareDescription, url });
        return;
      } catch {
        // abgebrochen oder nicht unterstützt
      }
    }
    await navigator.clipboard?.writeText(url);
  }

  return (
    <div className="space-y-10">
      <header className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Vergleich
        </p>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
              {reviews.map((r) => r.review.title).join(" vs. ")}
            </h1>
            <p className="max-w-2xl text-muted-foreground">{shareDescription}</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={handleShare} className="w-fit">
            <Share2 className="mr-2 size-4" aria-hidden="true" />
            Teilen
          </Button>
        </div>
      </header>

      <section aria-labelledby="compare-overview" className="space-y-4">
        <h2 id="compare-overview" className="font-serif text-2xl font-semibold tracking-tight">
          Überblick
        </h2>
        <div className={`grid gap-6 ${gridCols}`}>
          {reviews.map(({ review, style, verdict, formattedDate }) => (
            <article key={review.id} className="overflow-hidden rounded-lg border border-border bg-card">
              {review.images?.[0] ? (
                <div className="relative aspect-[16/9] bg-muted">
                  <Image
                    src={review.images[0]}
                    alt={`Cover: ${review.title}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    unoptimized
                  />
                </div>
              ) : (
                <div className="aspect-[16/9] bg-muted" aria-hidden="true" />
              )}
              <div className="space-y-4 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{style.label}</Badge>
                  <span className="text-xs text-muted-foreground">{verdict}</span>
                  {formattedDate && <span className="text-xs text-muted-foreground">· {formattedDate}</span>}
                </div>
                <Link
                  href={`/reviews/${review.slug}`}
                  className="block font-serif text-xl font-semibold leading-snug transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {review.title}
                </Link>
                <div className="flex items-center gap-4">
                  <ScoreBlock score={review.score} className="h-16 w-16 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium">Nerdiction-Score</p>
                    <p className="text-2xl font-semibold tabular-nums">{review.score}/100</p>
                  </div>
                </div>
                <Button asChild variant="outline" size="sm" className="w-full">
                  <Link href={`/reviews/${review.slug}`}>
                    Zum Test
                    <ExternalLink className="ml-2 size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="compare-score" className="space-y-4 rounded-lg border border-border bg-card p-6">
        <h2 id="compare-score" className="font-serif text-2xl font-semibold tracking-tight">
          Wertung im Vergleich
        </h2>
        <ReviewCompareScoreCompare
          scores={scoreCompare.scores}
          labels={scoreCompare.labels}
          average={scoreCompare.average}
          diffs={scoreCompare.diffs}
        />
      </section>

      <section aria-labelledby="compare-proscons" className="space-y-4">
        <h2 id="compare-proscons" className="font-serif text-2xl font-semibold tracking-tight">
          Stärken und Schwächen
        </h2>
        <div className={`grid gap-6 ${gridCols}`}>
          {reviews.map(({ review }) => (
            <div key={review.id} className="rounded-lg border border-border bg-card p-5">
              <h3 className="mb-4 font-serif text-lg font-semibold">{review.title}</h3>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Stärken</p>
                  <ul className="space-y-1.5 text-sm">
                    {(review.pros?.length ? review.pros : ["Keine Angaben"]).map((p, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-400">Schwächen</p>
                  <ul className="space-y-1.5 text-sm">
                    {(review.cons?.length ? review.cons : ["Keine Angaben"]).map((c, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-rose-500" aria-hidden="true" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="compare-specs" className="space-y-4">
        <h2 id="compare-specs" className="font-serif text-2xl font-semibold tracking-tight">
          Technische Daten
        </h2>
        {allSpecLabels.length === 0 ? (
          <p className="text-muted-foreground">Keine technischen Daten zum Vergleich vorhanden.</p>
        ) : (
          <div className={`grid gap-6 ${gridCols}`}>
            {reviews.map(({ review, specs }) => (
              <div key={review.id} className="rounded-lg border border-border bg-card p-5">
                <h3 className="mb-4 font-serif text-lg font-semibold">{review.title}</h3>
                <ReviewCompareSpecsTable specs={specs} />
              </div>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="compare-price" className="space-y-4">
        <h2 id="compare-price" className="font-serif text-2xl font-semibold tracking-tight">
          Preis und Angebote
        </h2>
        <div className={`grid gap-6 ${gridCols}`}>
          {reviews.map(({ review, priceHistory }) => (
            <div key={review.id} className="rounded-lg border border-border bg-card p-5">
              <h3 className="mb-4 font-serif text-lg font-semibold">{review.title}</h3>
              <ReviewComparePriceChart priceHistory={priceHistory} deals={review.deals} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="compare-media" className="space-y-4">
        <h2 id="compare-media" className="font-serif text-2xl font-semibold tracking-tight">
          Screenshots und Videos
        </h2>
        <div className={`grid gap-6 ${gridCols}`}>
          {reviews.map(({ review, videos }) => (
            <div key={review.id} className="space-y-4 rounded-lg border border-border bg-card p-5">
              <h3 className="font-serif text-lg font-semibold">{review.title}</h3>
              <ReviewCompareGallery images={review.images ?? []} title={review.title} />
              <ReviewCompareVideos videos={videos} title={review.title} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
