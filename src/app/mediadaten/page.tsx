import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Mail, ShieldCheck, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSiteUrl } from "@/lib/seo";
import prisma from "@/lib/prisma";
import {
  CRAWLER_PURPOSE_LABELS,
  getAiCrawler,
} from "@/lib/ai-crawlers";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mediadaten",
  description:
    "Wie Nerdiction testet, wie Kooperationen gekennzeichnet werden und wie oft KI-Assistenten die Inhalte abrufen.",
  alternates: {
    canonical: "/mediadaten",
  },
  openGraph: {
    type: "website",
    title: "Mediadaten | Nerdiction",
    description:
      "Testverfahren, Kennzeichnung von Kooperationen und gemessene Zugriffe von KI-Assistenten.",
    url: `${getSiteUrl()}/mediadaten`,
  },
};

const coverage = [
  {
    title: "Games",
    description: "Tests für PC und Konsole, von Indie bis AAA.",
  },
  {
    title: "Hardware",
    description: "Benchmarks, Temperaturen, Lautstärke und Alltagstauglichkeit.",
  },
  {
    title: "Film und Serie",
    description: "Reviews zu Kino, Streaming und Heimkino-Technik.",
  },
];

const formats = [
  {
    title: "Reviews",
    description: "Test mit Score, Pro-/Contra-Liste und Fazit.",
  },
  {
    title: "News",
    description: "Kurze Meldungen zu Releases, Patches und Preisen.",
  },
  {
    title: "Guides",
    description: "Anleitungen und Erklärstücke, häufig mit Hardware-Bezug.",
  },
  {
    title: "Listen",
    description: "Sammlungen und Empfehlungen nach Thema.",
  },
  {
    title: "Forum",
    description: "Moderierte Diskussionen der Community.",
  },
];

const principles = [
  "Testmuster kommen von Herstellern, die Redaktion entscheidet über Inhalt und Bewertung.",
  "Scores, Pro-/Contra-Listen und Fazit werden nicht mit Partnern abgestimmt.",
  "Bezahlte Zusammenarbeit wird am Artikel als solche gekennzeichnet.",
];

interface CrawlerRow {
  id: string;
  name: string;
  operator: string;
  purpose: string;
  hits: number;
  share: number;
}

interface CrawlerStats {
  total: number;
  since: Date;
  crawlers: CrawlerRow[];
  topPages: { path: string; hits: number }[];
}

async function getCrawlerStats(): Promise<CrawlerStats | null> {
  const since = new Date();
  since.setUTCHours(0, 0, 0, 0);
  since.setUTCDate(since.getUTCDate() - 29);

  try {
    const [byBot, byPath, total, first] = await Promise.all([
      prisma.aiCrawlerHit.groupBy({
        by: ["bot"],
        where: { day: { gte: since } },
        _sum: { hits: true },
      }),
      prisma.aiCrawlerHit.groupBy({
        by: ["path"],
        where: { day: { gte: since } },
        _sum: { hits: true },
        orderBy: { _sum: { hits: "desc" } },
        take: 5,
      }),
      prisma.aiCrawlerHit.aggregate({
        where: { day: { gte: since } },
        _sum: { hits: true },
      }),
      prisma.aiCrawlerHit.aggregate({
        _min: { day: true },
      }),
    ]);

    const totalHits = total._sum.hits ?? 0;
    if (totalHits === 0) return null;

    const crawlers = byBot
      .map((row) => {
        const crawler = getAiCrawler(row.bot);
        const hits = row._sum.hits ?? 0;
        return {
          id: row.bot,
          name: crawler?.name ?? row.bot,
          operator: crawler?.operator ?? "Unbekannt",
          purpose: crawler ? CRAWLER_PURPOSE_LABELS[crawler.purpose] : "—",
          hits,
          share: Math.round((hits / totalHits) * 100),
        };
      })
      .sort((a, b) => b.hits - a.hits);

    return {
      total: totalHits,
      since: first._min.day ?? since,
      crawlers,
      topPages: byPath.map((row) => ({
        path: row.path,
        hits: row._sum.hits ?? 0,
      })),
    };
  } catch {
    return null;
  }
}

function formatDay(value: Date): string {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(value);
}

const numberFormat = new Intl.NumberFormat("de-DE");

export default async function MediadatenPage() {
  const crawlerStats = await getCrawlerStats();

  return (
    <div className="mx-auto max-w-5xl space-y-14 pb-20">
      <header className="space-y-4">
        <nav aria-label="Brotkrumen-Navigation">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="transition-colors hover:text-primary">
                Startseite
              </Link>
            </li>
            <li aria-hidden="true" className="text-muted-foreground/50">
              /
            </li>
            <li className="font-medium text-foreground/80">Mediadaten</li>
          </ol>
        </nav>

        <span className="kicker text-primary">Für Partner</span>
        <h1 className="font-serif text-4xl font-semibold tracking-tight md:text-5xl">
          Mediadaten
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Was wir testen, wie eine Zusammenarbeit abläuft und welche Zahlen wir
          belegen können. Reichweite geben wir auf Anfrage an, nicht als
          Schätzung auf dieser Seite.
        </p>
        <div className="hero-rule mt-6" />
      </header>

      <section className="rounded-lg border border-border bg-card p-6">
        <div className="flex items-start gap-4">
          <div className="grid size-10 shrink-0 place-items-center rounded-md bg-muted">
            <FileText className="size-5 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              Keine Werbeflächen
            </h2>
            <p className="text-muted-foreground">
              Nerdiction zeigt keine Banner und keine Pop-ups. Diese Seite
              richtet sich an Hersteller, die Testmuster für redaktionelle
              Reviews stellen möchten.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="reichweite" className="space-y-4">
        <h2
          id="reichweite"
          className="font-serif text-2xl font-semibold tracking-tight"
        >
          Reichweite
        </h2>
        <p className="max-w-3xl text-muted-foreground">
          Wir veröffentlichen keine geschätzten Besucherzahlen. Ausgewertete
          Zugriffe entstehen nur mit Einwilligung über Google Analytics. Wenn
          Sie belegte Monatswerte für Seitenaufrufe, Sitzungen und
          Geräteverteilung brauchen, senden wir sie mit Zeitraum und Quelle zu.
        </p>
        <p className="max-w-3xl text-muted-foreground">
          Für Planung und Freigabe reicht in der Regel ein Blick auf die
          veröffentlichten Tests. Eine Übersicht nach Kategorie steht unter{" "}
          <Link href="/reviews" className="text-primary hover:underline">
            Reviews
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="ki-crawler" className="space-y-5">
        <div className="space-y-2">
          <h2
            id="ki-crawler"
            className="font-serif text-2xl font-semibold tracking-tight"
          >
            KI-Assistenten und ihre Crawler
          </h2>
          <p className="max-w-3xl text-muted-foreground">
            Wir zählen, wie oft bekannte KI-Crawler Nerdiction abrufen. Die
            Werte stammen aus dem laufenden Betrieb und werden nicht geschätzt.
          </p>
        </div>

        {crawlerStats ? (
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border px-6 py-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  Anfragen in den letzten 30 Tagen
                </p>
                <p className="font-serif text-3xl font-semibold tabular-nums">
                  {numberFormat.format(crawlerStats.total)}
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                seit {formatDay(crawlerStats.since)}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="px-6 py-3 font-medium">Crawler</th>
                    <th className="px-6 py-3 font-medium">Zweck</th>
                    <th className="px-6 py-3 text-right font-medium">
                      Anfragen
                    </th>
                    <th className="px-6 py-3 text-right font-medium">Anteil</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {crawlerStats.crawlers.map((crawler) => (
                    <tr key={crawler.id}>
                      <td className="px-6 py-3">
                        <span className="font-medium text-foreground">
                          {crawler.name}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {crawler.operator}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-muted-foreground">
                        {crawler.purpose}
                      </td>
                      <td className="px-6 py-3 text-right tabular-nums">
                        {numberFormat.format(crawler.hits)}
                      </td>
                      <td className="px-6 py-3 text-right tabular-nums text-muted-foreground">
                        {crawler.share} %
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {crawlerStats.topPages.length > 0 && (
              <div className="border-t border-border px-6 py-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  Meistgelesene Pfade
                </p>
                <ul className="mt-2 space-y-1 text-sm">
                  {crawlerStats.topPages.map((page) => (
                    <li
                      key={page.path}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <span className="truncate font-mono text-xs text-foreground/80">
                        {page.path}
                      </span>
                      <span className="shrink-0 tabular-nums text-muted-foreground">
                        {numberFormat.format(page.hits)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border bg-muted/30 p-6">
            <div className="flex items-start gap-4">
              <div className="grid size-10 shrink-0 place-items-center rounded-md bg-background">
                <Bot className="size-5 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <p className="font-medium text-foreground">
                  Noch keine Zugriffe erfasst
                </p>
                <p className="max-w-2xl text-sm text-muted-foreground">
                  Die Messung startet mit dem ersten erkannten Abruf.
                  Rückwirkende Zahlen gibt es nicht; sobald ein Crawler
                  zugreift, erscheint die Auswertung an dieser Stelle.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-4 text-sm text-muted-foreground sm:grid-cols-2">
          <p>
            Erfasst werden Datum, Pfad und der vom Crawler selbst angegebene
            User-Agent. Eine IP-Adresse oder ein Cookie speichern wir dafür
            nicht.
          </p>
          <p>
            Die Zuordnung folgt den offiziellen Crawler-Namen. Ein gefälschter
            User-Agent kann die Zahl verzerren. Generische Suchbots wie
            Googlebot zählen wir nicht als KI-Zugriff.
          </p>
        </div>
      </section>

      <section aria-labelledby="abdeckung" className="space-y-4">
        <h2
          id="abdeckung"
          className="font-serif text-2xl font-semibold tracking-tight"
        >
          Was wir abdecken
        </h2>
        <dl className="divide-y divide-border border-y border-border">
          {coverage.map((item) => (
            <div
              key={item.title}
              className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <dt className="font-semibold text-foreground">{item.title}</dt>
              <dd className="text-sm text-muted-foreground">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="formate" className="space-y-4">
        <h2
          id="formate"
          className="font-serif text-2xl font-semibold tracking-tight"
        >
          Formate
        </h2>
        <dl className="divide-y divide-border border-y border-border">
          {formats.map((item) => (
            <div
              key={item.title}
              className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <dt className="font-semibold text-foreground">{item.title}</dt>
              <dd className="text-sm text-muted-foreground">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="prinzipien" className="space-y-4">
        <h2
          id="prinzipien"
          className="font-serif text-2xl font-semibold tracking-tight"
        >
          Unabhängigkeit
        </h2>
        <ul className="space-y-3">
          {principles.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground">
          Details zum Ablauf stehen unter{" "}
          <Link href="/kooperationen" className="text-primary hover:underline">
            Kooperationen
          </Link>
          .
        </p>
      </section>

      <section className="rounded-lg border border-border bg-card p-6 md:p-8">
        <h2 className="font-serif text-2xl font-semibold tracking-tight">
          Daten anfragen
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Schreiben Sie kurz, welches Produkt und welchen Zeitraum Sie planen.
          Wir antworten mit Testumfang, Termin und den passenden Zahlen.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="gap-2">
            <a href="mailto:kontakt@nerdiction.de?subject=Anfrage%20Mediadaten%20-%20Nerdiction">
              <Mail className="size-4" />
              Anfrage senden
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link href="/kooperationen">
              Ablauf ansehen
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
