import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBestOfByCategory, getBestOfReviews, getCategoryLabel, getCategoryDescription, getCategoryIcon, BEST_OF_YEARS, BEST_OF_SORTS, type ReviewCategory } from "@/lib/best-of";
import { BestOfCard, BestOfCardList } from "@/components/best-of/BestOfCard";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Filter, X } from "lucide-react";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{
    year?: string;
    sort?: string;
    minScore?: string;
    page?: string;
  }>;
}

const PAGE_SIZE = 12;

function validateCategory(cat: string): ReviewCategory | null {
  const validCategories: ReviewCategory[] = ["GAMES", "MOVIES", "SERIES", "HARDWARE"];
  const upper = cat.toUpperCase() as ReviewCategory;
  return validCategories.includes(upper) ? upper : null;
}

export async function generateMetadata({ params, searchParams }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const { year } = await searchParams;
  const cat = validateCategory(category);
  const y = year ? parseInt(year, 10) : new Date().getFullYear();

  if (!cat) return { title: "Kategorie nicht gefunden" };

  return {
    title: `Beste ${getCategoryLabel(cat)} ${y} – Top ${getCategoryLabel(cat)} | Nerdiction`,
    description: `Die besten ${getCategoryLabel(cat).toLowerCase()} des Jahres ${y}. Nach Wertung, Aktualität oder Beliebtheit sortierbar.`,
    openGraph: {
      title: `Beste ${getCategoryLabel(cat)} ${y} | Nerdiction`,
      description: `Top ${getCategoryLabel(cat).toLowerCase()} des Jahres`,
      type: "website",
    },
  };
}

export default async function BestOfCategoryPage({ params, searchParams }: CategoryPageProps) {
  const { category } = await params;
  const sp = await searchParams;
  const cat = validateCategory(category);
  const year = sp.year ? parseInt(sp.year, 10) : new Date().getFullYear();
  const sort = (sp.sort || "score") as "score" | "recent" | "popular";
  const minScore = sp.minScore ? parseInt(sp.minScore, 10) : undefined;
  const page = Math.max(1, parseInt(sp.page || "1", 10));

  if (!cat) notFound();

  // Get total count for pagination
  const allReviews = await getBestOfReviews({
    category: cat,
    year,
    minScore,
    sort,
    limit: 1000,
  });

  const totalPages = Math.ceil(allReviews.length / PAGE_SIZE);
  const paginatedReviews = allReviews.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (page > totalPages && totalPages > 0) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 space-y-8">
      {/* Header */}
      <header className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-5xl" aria-hidden="true">{getCategoryIcon(cat)}</span>
            <div>
              <span className="kicker text-primary">Bestenliste {year}</span>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mt-1">
                Beste {getCategoryLabel(cat)} {year}
              </h1>
            </div>
          </div>
          <Link
            href="/best-of"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors self-start"
          >
            <ChevronLeft className="size-4" />
            Zur Übersicht
          </Link>
        </div>

        <p className="text-muted-foreground max-w-2xl">{getCategoryDescription(cat)}</p>

        {/* Filter Bar */}
        <div className="rounded-lg border border-border bg-card p-4">
          <form action={`/best-of/${category}`} method="get" className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-muted-foreground">Jahr</span>
                <select
                  name="year"
                  defaultValue={String(year)}
                  className="h-9 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {BEST_OF_YEARS.map((y) => (
                    <option key={y} value={String(y)}>{y}</option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-muted-foreground">Sortierung</span>
                <select
                  name="sort"
                  defaultValue={sort}
                  className="h-9 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {BEST_OF_SORTS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-muted-foreground">Mindestwertung</span>
                <input
                  name="minScore"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="z.B. 80"
                  defaultValue={minScore ?? ""}
                  className="h-9 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring tabular-nums"
                />
              </label>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
                >
                  <Filter className="size-4" />
                  Filtern
                </button>
              </div>
            </div>

            {(year !== new Date().getFullYear() || sort !== "score" || minScore) && (
              <Link
                href={`/best-of/${category}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="size-4" />
                Filter zurücksetzen
              </Link>
            )}
          </form>
        </div>
      </header>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {allReviews.length} {getCategoryLabel(cat).toLowerCase()} gefunden
        </p>
        {totalPages > 1 && (
          <span className="text-sm text-muted-foreground tabular-nums">
            Seite {page} von {totalPages}
          </span>
        )}
      </div>

      {/* Grid/List Toggle & View */}
      <div className="space-y-4" role="list" aria-label={`${getCategoryLabel(cat)} Bestenliste`}>
        {paginatedReviews.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">Keine Einträge für diese Filter gefunden.</p>
            <Link
              href={`/best-of/${category}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/90"
            >
              Filter zurücksetzen
            </Link>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" role="list">
              {paginatedReviews.map((review, i) => (
                <BestOfCard key={review.id} review={review} rank={(page - 1) * PAGE_SIZE + i + 1} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav aria-label="Seitennavigation" className="flex items-center justify-center gap-2 border-t border-border pt-6">
                {page > 1 && (
                  <Link
                    href={`/best-of/${category}?${new URLSearchParams({ ...sp, page: String(page - 1) }).toString()}`}
                    className="px-3 py-1.5 text-sm rounded-md border border-border bg-background hover:bg-accent transition-colors"
                    aria-label="Vorherige Seite"
                  >
                    <ChevronLeft className="size-4" />
                  </Link>
                )}

                <span className="px-3 py-1.5 text-sm rounded-md border border-border bg-card tabular-nums">
                  Seite {page} von {totalPages}
                </span>

                {page < totalPages && (
                  <Link
                    href={`/best-of/${category}?${new URLSearchParams({ ...sp, page: String(page + 1) }).toString()}`}
                    className="px-3 py-1.5 text-sm rounded-md border border-border bg-background hover:bg-accent transition-colors"
                    aria-label="Nächste Seite"
                  >
                    <ChevronRight className="size-4" />
                  </Link>
                )}
              </nav>
            )}
          </>
        )}
      </div>

      {/* CTA */}
      <section className="border-t border-border pt-8 text-center">
        <h2 className="font-serif text-2xl font-semibold tracking-tight mb-3">
          Noch mehr {getCategoryLabel(cat).toLowerCase()} entdecken
        </h2>
        <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
          Durchstöbere alle Reviews dieser Kategorie oder nutze die erweiterte Suche.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href={`/reviews?category=${cat.toLowerCase()}`} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors">
            Alle {getCategoryLabel(cat)} anzeigen
          </Link>
          <Link href="/suche" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-muted-foreground bg-accent hover:bg-accent/80 rounded-full transition-colors">
            Erweiterte Suche
          </Link>
        </div>
      </section>
    </div>
  );
}