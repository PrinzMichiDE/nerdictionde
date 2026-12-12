import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Gamepad2, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { generateBreadcrumbSchema, getSiteUrl, SITE_NAME } from "@/lib/seo";
import { GuideSyncTrigger } from "@/components/guides/GuideSyncTrigger";
import { GUIDE_CATEGORY_LABELS } from "@/lib/guide-sources";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: `Guides & Wiki | ${SITE_NAME}`,
  },
  description:
    "Guides, Tutorials und Wiki-Einträge zu Gaming, Hardware und Technik. Tipps und Kaufberatungen für die Community.",
  alternates: {
    canonical: "/community/guides",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "de_DE",
    url: `${getSiteUrl()}/community/guides`,
    title: `Guides & Wiki | ${SITE_NAME}`,
    description:
      "Guides, Tutorials und Wiki-Einträge zu Gaming, Hardware und Technik.",
    images: [
      {
        url: `${getSiteUrl()}/icon-512.png`,
        width: 512,
        height: 512,
        alt: `${SITE_NAME} - Guides & Wiki`,
      },
    ],
  },
};

const categories = [
  {
    key: "gaming",
    title: GUIDE_CATEGORY_LABELS.gaming,
    description: "Tipps, Builds, Walkthroughs und Strategien für Spiele.",
    icon: Gamepad2,
    href: "/community/guides/gaming",
  },
  {
    key: "hardware",
    title: GUIDE_CATEGORY_LABELS.hardware,
    description: "PC-Builds, Kaufberatung, Overclocking und Fehlersuche.",
    icon: Monitor,
    href: "/community/guides/hardware",
  },
] as const;

export default async function GuidesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Startseite", url: `${getSiteUrl()}/` },
    { name: "Community", url: `${getSiteUrl()}/forum` },
    { name: "Guides & Wiki", url: `${getSiteUrl()}/community/guides` },
  ]);

  const [counts, guides, wiki] = await Promise.all([
    prisma.guide.groupBy({
      by: ["category"],
      where: { type: "guide", status: "published" },
      _count: { id: true },
    }),
    prisma.guide.findMany({
      where: { type: "guide", status: "published" },
      orderBy: [{ publishedAt: "desc" }],
      take: 5,
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        category: true,
      },
    }),
    prisma.guide.findMany({
      where: { type: "wiki", status: "published" },
      orderBy: [{ title: "asc" }],
      take: 5,
      select: { id: true, title: true, slug: true, category: true },
    }),
  ]);

  const countByCategory = new Map(
    counts.map((row) => [row.category, row._count.id])
  );

  return (
    <>
      <GuideSyncTrigger />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-5xl space-y-14 pb-16">
        <header className="space-y-4">
          <nav aria-label="Brotkrumen-Navigation">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="transition-colors hover:text-primary">
                  Startseite
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/forum"
                  className="transition-colors hover:text-primary"
                >
                  Community
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground/80">Guides & Wiki</li>
            </ol>
          </nav>

          <span className="kicker text-primary">Community</span>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Guides & Wiki
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Anleitungen und Nachschlagewerk zu Gaming und Hardware, geschrieben
            von der Community.
          </p>
          <div className="hero-rule mt-6" />
        </header>

        <section aria-labelledby="kategorien" className="space-y-6">
          <h2
            id="kategorien"
            className="font-serif text-2xl font-semibold tracking-tight"
          >
            Kategorien
          </h2>

          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const count = countByCategory.get(category.key) ?? 0;
              return (
                <Link
                  key={category.key}
                  href={category.href}
                  className="group flex flex-col gap-2 bg-card p-6 transition-colors hover:bg-muted/50"
                >
                  <span className="flex items-center gap-2 text-lg font-semibold text-foreground group-hover:text-primary">
                    <Icon
                      className="size-5 text-primary"
                      aria-hidden="true"
                    />
                    {category.title}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {category.description}
                  </span>
                  <span className="mt-auto pt-2 text-sm text-muted-foreground tabular-nums">
                    {count === 0
                      ? "Noch keine Einträge"
                      : `${count} ${count === 1 ? "Eintrag" : "Einträge"}`}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="neue-guides" className="space-y-6">
          <h2
            id="neue-guides"
            className="font-serif text-2xl font-semibold tracking-tight"
          >
            Neue Guides
          </h2>

          {guides.length === 0 ? (
            <p className="rounded-lg border border-dashed border-border py-10 text-center text-muted-foreground">
              Noch keine Guides veröffentlicht.
            </p>
          ) : (
            <div className="divide-y divide-border border-y border-border">
              {guides.map((guide) => (
                <Link
                  key={guide.id}
                  href={`/community/guides/${guide.slug}`}
                  className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6"
                >
                  <span className="space-y-1">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-primary">
                      {GUIDE_CATEGORY_LABELS[
                        guide.category as keyof typeof GUIDE_CATEGORY_LABELS
                      ] ?? guide.category}
                    </span>
                    <span className="block font-serif text-lg font-semibold text-foreground group-hover:text-primary">
                      {guide.title}
                    </span>
                    {guide.excerpt && (
                      <span className="block text-sm text-muted-foreground">
                        {guide.excerpt}
                      </span>
                    )}
                  </span>
                  <ArrowRight
                    className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          )}
        </section>

        <section aria-labelledby="wiki" className="space-y-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="wiki"
              className="font-serif text-2xl font-semibold tracking-tight"
            >
              Wiki
            </h2>
            <Link
              href="/community/wiki"
              className="text-sm font-medium text-primary hover:underline"
            >
              Alle Einträge
            </Link>
          </div>

          {wiki.length === 0 ? (
            <p className="text-muted-foreground">
              Das Wiki wird gerade aufgebaut.
            </p>
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2">
              {wiki.map((entry) => (
                <li key={entry.id}>
                  <Link
                    href={`/community/wiki/${entry.slug}`}
                    className="flex items-center justify-between gap-3 rounded-md border border-border px-4 py-3 text-sm text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {entry.title}
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <Card className="p-8">
            <BookOpen
              className="size-8 text-primary"
              aria-hidden="true"
            />
            <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight">
              Eigenen Guide schreiben
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Teilen Sie Ihr Wissen mit der Community. Themenvorschläge und
              fertige Texte gehen über das Forum ein.
            </p>
            <Button asChild size="lg" className="mt-6 gap-2">
              <Link href="/forum">
                Im Forum vorschlagen
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Card>
        </section>
      </div>
    </>
  );
}
