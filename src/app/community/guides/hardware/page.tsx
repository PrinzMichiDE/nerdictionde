import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Monitor } from "lucide-react";
import { Card } from "@/components/ui/card";
import { generateBreadcrumbSchema, getSiteUrl, SITE_NAME } from "@/lib/seo";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: {
    absolute: `Hardware Guides | ${SITE_NAME}`,
  },
  description: "PC-Builds, Kaufberatung, Komponenten und Troubleshooting.",
  alternates: {
    canonical: "/community/guides/hardware",
  },
};

export const dynamic = "force-dynamic";

export default async function HardwareGuidesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Startseite", url: `${getSiteUrl()}/` },
    { name: "Community", url: `${getSiteUrl()}/forum` },
    { name: "Guides & Wiki", url: `${getSiteUrl()}/community/guides` },
    {
      name: "Hardware Guides",
      url: `${getSiteUrl()}/community/guides/hardware`,
    },
  ]);

  const guides = await prisma.guide.findMany({
    where: { type: "guide", category: "hardware", status: "published" },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-5xl pb-16">
        <header className="mb-10 space-y-4">
          <nav aria-label="Brotkrumen-Navigation">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary">
                  Startseite
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/community/guides" className="hover:text-primary">
                  Guides & Wiki
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground/80">Hardware Guides</li>
            </ol>
          </nav>

          <div className="flex items-center gap-4">
            <div className="grid size-12 place-items-center rounded-md bg-chart-1/15">
              <Monitor className="size-6 text-chart-1" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
                Hardware Guides
              </h1>
              <p className="mt-1 text-muted-foreground">
                PC-Builds, Kaufberatung und Fehlersuche
              </p>
            </div>
          </div>

          <Link
            href="/community/guides"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Zurück zu allen Guides
          </Link>
        </header>

        {guides.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border py-12 text-center text-muted-foreground">
            Noch keine Hardware-Guides vorhanden.
          </p>
        ) : (
          <div className="divide-y divide-border border-y border-border">
            {guides.map((guide) => (
              <Link
                key={guide.id}
                href={`/community/guides/${guide.slug}`}
                className="group flex items-start justify-between gap-4 py-5"
              >
                <div>
                  <h2 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary">
                    {guide.title}
                  </h2>
                  {guide.excerpt && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {guide.excerpt}
                    </p>
                  )}
                </div>
                <ArrowRight
                  className="mt-1 size-5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        )}

        <Card className="mt-10 p-6">
          <p className="text-muted-foreground">
            Ein Thema fehlt? Stellen Sie die Frage im{" "}
            <Link href="/forum" className="text-primary hover:underline">
              Forum
            </Link>
            .
          </p>
        </Card>
      </div>
    </>
  );
}
