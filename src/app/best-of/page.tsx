import { Metadata } from "next";
import { getBestOfAllCategories, getCategoryLabel, getCategoryDescription, getCategoryIcon, BEST_OF_YEARS } from "@/lib/best-of";
import { BestOfCard } from "@/components/best-of/BestOfCard";
import { ScoreBlock } from "@/components/shared/ScoreBlock";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bestenlisten 2024 – Top Games, Hardware, Filme & Serien | Nerdiction",
  description: "Die besten Produkte des Jahres: Games, Hardware, Filme, Serien. Automatisch generiert aus unseren unabhängigen Tests. Filterbar nach Jahr, Kategorie, Preis.",
  openGraph: {
    title: "Bestenlisten 2024 – Nerdiction",
    description: "Top Games, Hardware, Filme & Serien des Jahres",
    type: "website",
  },
};

interface BestOfPageProps {
  searchParams: Promise<{
    year?: string;
    sort?: string;
  }>;
}

export default async function BestOfPage({ searchParams }: BestOfPageProps) {
  const params = await searchParams;
  const year = params.year ? parseInt(params.year, 10) : new Date().getFullYear();
  const sort = (params.sort || "score") as "score" | "recent" | "popular";

  const categoriesData = await getBestOfAllCategories({
    year,
    limitPerCategory: 4,
    sort,
  });

  const categories = Object.entries(categoriesData).filter(([, reviews]) => reviews.length > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 space-y-12">
      {/* Hero */}
      <header className="text-center space-y-4">
        <span className="kicker text-primary">Bestenlisten {year}</span>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-balance">
          Die besten Produkte des Jahres
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Automatisch generiert aus unseren unabhängigen Tests. Keine bezahlten Platzierungen – nur ehrliche Wertungen.
        </p>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <label htmlFor="year-filter" className="text-sm font-medium text-muted-foreground">
            Jahr:
          </label>
          <select
            id="year-filter"
            defaultValue={String(year)}
            onChange={(e) => window.location.href = `/best-of?year=${e.target.value}&sort=${sort}`}
            className="h-10 w-auto rounded-sm border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {BEST_OF_YEARS.map((y) => (
              <option key={y} value={String(y)}>{y}</option>
            ))}
          </select>

          <label htmlFor="sort-filter" className="text-sm font-medium text-muted-foreground">
            Sortierung:
          </label>
          <select
            id="sort-filter"
            defaultValue={sort}
            onChange={(e) => window.location.href = `/best-of?year=${year}&sort=${e.target.value}`}
            className="h-10 w-auto rounded-sm border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="score">Höchste Wertung</option>
            <option value="recent">Neueste zuerst</option>
            <option value="popular">Meist bewertet</option>
          </select>

          <Link
            href="/best-of/games"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
          >
            Alle Kategorien anzeigen
          </Link>
        </div>
      </header>

      {/* Category Sections */}
      {categories.map(([category, reviews]) => (
        <section key={category} className="space-y-6" aria-labelledby={`cat-${category}`}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-4xl" aria-hidden="true">{getCategoryIcon(category as any)}</span>
              <div>
                <h2 id={`cat-${category}`} className="font-serif text-2xl md:text-3xl font-semibold tracking-tight">
                  {getCategoryLabel(category as any)}
                </h2>
                <p className="text-sm text-muted-foreground">{getCategoryDescription(category as any)}</p>
              </div>
            </div>
            <Link
              href={`/best-of/${category.toLowerCase()}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/90 transition-colors self-start"
            >
              Alle anzeigen
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((review, i) => (
              <BestOfCard key={review.id} review={review} rank={i + 1} />
            ))}
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="border-t border-border pt-12 text-center">
        <h2 className="font-serif text-2xl md:text-3xl font-semibold tracking-tight mb-3">
          Mehr entdecken
        </h2>
        <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
          Stöbere in allen Reviews, nutze die erweiterte Suche oder erstelle deine eigene kuratierte Liste.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/reviews" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors">
            Alle Reviews
          </Link>
          <Link href="/suche" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-muted-foreground bg-accent hover:bg-accent/80 rounded-full transition-colors">
            Erweiterte Suche
          </Link>
          <Link href="/listen" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-muted-foreground bg-accent hover:bg-accent/80 rounded-full transition-colors">
            Community-Listen
          </Link>
        </div>
      </section>
    </div>
  );
}