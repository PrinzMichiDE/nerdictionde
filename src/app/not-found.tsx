import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Home, FileText, Gamepad2, Monitor, Film, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description: "Die angeforderte Seite wurde nicht gefunden.",
  robots: {
    index: false,
    follow: true,
  },
};

const POPULAR_CATEGORIES = [
  { href: "/reviews?category=game", label: "Games", icon: Gamepad2, count: "Tests" },
  { href: "/reviews?category=hardware", label: "Hardware", icon: Monitor, count: "Tests" },
  { href: "/reviews?category=movie", label: "Filme", icon: Film, count: "Reviews" },
  { href: "/reviews?category=series", label: "Serien", icon: Film, count: "Reviews" },
];

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto text-center py-16 md:py-24 space-y-8">
      <div className="space-y-4">
        <span className="kicker text-primary">Fehler 404</span>
        <h1 className="font-serif text-4xl md:text-5xl font-semibold tracking-tight">
          Seite nicht gefunden
        </h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          Die angeforderte Seite existiert nicht oder wurde verschoben.
          Vielleicht hat sich die URL geändert oder du hast dich vertippt.
        </p>
      </div>

      {/* Search Form */}
      <div className="max-w-md mx-auto">
        <form action="/suche" method="get" className="space-y-3">
          <label htmlFor="404-search" className="block text-left text-sm font-medium text-foreground">
            Suche auf Nerdiction
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" aria-hidden="true" />
            <input
              id="404-search"
              name="query"
              type="search"
              placeholder="Suche nach Games, Hardware, Filmen, Serien…"
              className="w-full h-12 rounded-xl border border-border bg-background pl-10 pr-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              autoComplete="off"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Oder stöbere in unseren Kategorien unten.
          </p>
        </form>
      </div>

      {/* Popular Categories */}
      <div className="space-y-4 border-t border-border pt-6">
        <h2 className="font-serif text-lg font-semibold tracking-tight text-foreground">
          Beliebte Kategorien
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="group flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-accent/30 transition-all duration-200 text-left"
            >
              <div className="flex-shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                <cat.icon className="size-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {cat.label}
                </p>
                <p className="text-xs text-muted-foreground truncate">{cat.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-border">
        <Button asChild size="lg">
          <Link href="/" className="flex items-center gap-2">
            <Home className="size-4" aria-hidden="true" />
            Zur Startseite
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/reviews" className="flex items-center gap-2">
            <FileText className="size-4" aria-hidden="true" />
            Alle Reviews
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/forum" className="flex items-center gap-2">
            <MessageSquare className="size-4" aria-hidden="true" />
            Forum
          </Link>
        </Button>
      </div>
    </div>
  );
}