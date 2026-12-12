import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  FileText,
  CheckCircle2,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { generateBreadcrumbSchema, getSiteUrl, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: `Kooperationen & Business | ${SITE_NAME}`,
  },
  description:
    "Testmuster für Games, Hardware und Film: Wie Reviews bei Nerdiction ablaufen, wie Kooperationen gekennzeichnet werden und was redaktionelle Unabhängigkeit konkret bedeutet.",
  alternates: {
    canonical: "/kooperationen",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "de_DE",
    url: `${getSiteUrl()}/kooperationen`,
    title: `Kooperationen & Business | ${SITE_NAME}`,
    description:
      "Ablauf, Kennzeichnung und Grenzen von Kooperationen bei Nerdiction.",
    images: [
      {
        url: `${getSiteUrl()}/icon-512.png`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Kooperationen & Business Partnerschaften`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@nerdiction",
    title: `Kooperationen & Business | ${SITE_NAME}`,
    description:
      "Ablauf, Kennzeichnung und Grenzen von Kooperationen bei Nerdiction.",
    images: [`${getSiteUrl()}/icon-512.png`],
  },
};

interface ServiceItem {
  title: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
}

interface ProcessStep {
  step: number;
  title: string;
  description: string;
  details: string[];
}

const promises = [
  "Der Score folgt aus dem Test, nicht aus dem Auftrag.",
  "Jeder bezahlte Beitrag ist als Kooperation oder Anzeige gekennzeichnet.",
  "Geprüft werden Fakten, nicht die Bewertung. Eine Freigabe des Textes gibt es nicht.",
];

const services: ServiceItem[] = [
  {
    title: "Game-Reviews",
    description:
      "Vollständige Tests auf PC und Konsole, von Indie bis AAA.",
    features: [
      "Gameplay, Grafik, Performance, Sound",
      "Pro-/Contra-Liste und Score",
      "Artikel mit Schema.org-Auszeichnung",
    ],
    ctaText: "Game-Review anfragen",
    ctaHref: "mailto:review@nerdiction.de?subject=Game-Review-Anfrage",
  },
  {
    title: "Hardware & Technik",
    description:
      "Analysen mit Messwerten statt Herstellerdaten.",
    features: [
      "Benchmarks und Performance-Messungen",
      "Temperaturen, Lautstärke, Verarbeitung",
      "Preis-Leistungs-Einordnung",
    ],
    ctaText: "Hardware-Test anfragen",
    ctaHref: "mailto:hardware@nerdiction.de?subject=Hardware-Test-Anfrage",
  },
  {
    title: "Sponsored Content & Guides",
    description:
      "Redaktionell betreute Inhalte mit klarer Kennzeichnung.",
    features: [
      "How-to-Guides und Tutorials",
      "Produktvergleiche und Bestenlisten",
      "Saisonale Inhalte, etwa vor dem Weihnachtsgeschäft",
    ],
    ctaText: "Content anfragen",
    ctaHref: "mailto:content@nerdiction.de?subject=Sponsored-Content-Anfrage",
  },
  {
    title: "Launch-Begleitung",
    description:
      "Review-Termin, Embargo und Ausspielung auf einen Fahrplan bringen.",
    features: [
      "Veröffentlichung zum vereinbarten Termin",
      "Abgestimmte Ausspielung über die Kanäle",
      "Pressematerial und Assets eingebunden",
    ],
    ctaText: "Launch planen",
    ctaHref: "mailto:launch@nerdiction.de?subject=Launch-Kooperation",
  },
];

const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Anfrage & Briefing",
    description: "Sie senden Produktinfos, Ziel und Zeitrahmen.",
    details: [
      "Produktbeschreibung und Alleinstellungsmerkmal",
      "Zielgruppe und Kernaussagen",
      "Gewünschter Veröffentlichungstermin",
      "Embargo, falls relevant",
    ],
  },
  {
    step: 2,
    title: "Abstimmung & Planung",
    description: "Wir legen Testkriterien, Umfang und Termine fest.",
    details: [
      "Testprotokoll und Bewertungskriterien",
      "Festlegung der Lieferungen",
      "Zeitplan mit Meilensteinen",
      "Ansprechpartner auf beiden Seiten",
    ],
  },
  {
    step: 3,
    title: "Produktversand & Test",
    description: "Der Test läuft unter realen Bedingungen.",
    details: [
      "Versand an die Redaktion",
      "Installation, Einrichtung und Einarbeitung",
      "Testzeitraum je nach Produkt, mindestens eine Woche",
      "Dokumentation mit Fotos, Videos und Messwerten",
    ],
  },
  {
    step: 4,
    title: "Review-Erstellung",
    description: "Artikel mit Score, Pro/Contra und Fazit.",
    details: [
      "Aufbau nach festem Review-Template",
      "Bewertung nach den im Briefing genannten Kriterien",
      "SEO und Schema.org-Auszeichnung",
      "Korrekturschleife für faktische Fehler",
    ],
  },
  {
    step: 5,
    title: "Veröffentlichung & Ausspielung",
    description: "Live auf nerdiction.de und über die Social-Kanäle.",
    details: [
      "Veröffentlichung zum vereinbarten Termin",
      "Cross-Posting auf den eigenen Kanälen",
      "Newsletter, sofern gebucht",
      "Moderation der Kommentare",
    ],
  },
  {
    step: 6,
    title: "Auswertung & Nachbetreuung",
    description: "Zahlen zum Beitrag und Anschlussthemen.",
    details: [
      "Aufrufe, Verweildauer und Interaktion",
      "Nachträgliche Updates bei Patches oder DLCs",
      "Absprache für weitere Tests",
    ],
  },
];

const principles = [
  {
    title: "Redaktionelle Unabhängigkeit",
    description:
      "Scores, Pro-/Contra-Listen und Fazit entstehen in der Redaktion. Verträge sichern das zu.",
  },
  {
    title: "Transparente Kennzeichnung",
    description:
      "Jede Kooperation wird als solche ausgewiesen, nach § 18 MStV.",
  },
  {
    title: "Ehrliche Bewertung",
    description:
      "Auch Schwächen kommen in den Text. Ein Testmuster kauft kein Ergebnis.",
  },
  {
    title: "Feste Ansprechpartner",
    description:
      "Eine Person für den Ablauf, klare Termine und Rückmeldung bei Verzögerungen.",
  },
];

const faqItems = [
  {
    question: "Wie lange dauert ein typischer Test?",
    answer:
      "Je nach Produkt: Games brauchen ein bis zwei Wochen Spielzeit, Hardware zwei bis drei Wochen für Benchmarks und Langzeittest. Den genauen Zeitrahmen stimmen wir im Briefing ab.",
  },
  {
    question: "Können wir das Review vorab sehen?",
    answer:
      "Sie erhalten eine Korrekturschleife für faktische Fehler, etwa falsche technische Daten. Meinung, Score und Pro/Contra bleiben redaktionell und werden nicht geändert.",
  },
  {
    question: "Was kostet eine Kooperation?",
    answer:
      "Der Preis hängt vom Umfang ab: Review-Typ, Ausspielung und Laufzeit. Senden Sie eine Anfrage, Sie bekommen ein Angebot mit festen Positionen.",
  },
  {
    question: "Wie wird die Unabhängigkeit gewahrt?",
    answer:
      "Die Trennung von Vertrieb und Redaktion ist vertraglich festgehalten. Es gibt keine Garantie auf einen positiven Score. Bezahlte Beiträge tragen eine Kennzeichnung nach § 18 MStV.",
  },
  {
    question: "Welche Kanäle werden bespielt?",
    answer:
      "Website und die eigenen Social-Media-Kanäle. Newsletter und Video-Ausspielung sind optional und werden im Briefing festgelegt.",
  },
  {
    question: "Bietet ihr auch Video-Content an?",
    answer:
      "Auf Anfrage entstehen kurze Clips, etwa Gameplay, Unboxing oder Benchmarks, zur Einbindung auf der Website und in Social Media. Das läuft mit eigenem Budget und Zeitplan.",
  },
];

export default function KooperationenPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Startseite", url: `${getSiteUrl()}/` },
    { name: "Kooperationen", url: `${getSiteUrl()}/kooperationen` },
  ]);

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Nerdiction Produkttests & Kooperationen",
    description:
      "Produkttests für Games, Hardware und Consumer Electronics. Redaktionell unabhängig und als Kooperation gekennzeichnet.",
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: getSiteUrl(),
      logo: `${getSiteUrl()}/icon-512.png`,
      sameAs: [
        "https://twitter.com/nerdiction",
        "https://bsky.app/profile/nerdiction.bsky.social",
      ],
    },
    areaServed: "DE, AT, CH",
    serviceType: [
      "Game Reviews",
      "Hardware Tests",
      "Sponsored Content",
      "Launch Campaigns",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />

      <div className="mx-auto max-w-5xl space-y-16 pb-20">
        <header className="space-y-6 pt-4">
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
              <li className="font-medium text-foreground/80">Kooperationen</li>
            </ol>
          </nav>

          <span className="kicker text-primary">
            Für Hersteller, Publisher und Marken
          </span>
          <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl lg:text-6xl">
            Produkttests, deren Ergebnis offen bleibt
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Wir testen Games, Hardware und Technik für Leser, die vor einer
            Kaufentscheidung stehen. Sie stellen das Testmuster, wir
            veröffentlichen das Ergebnis, auch wenn es nicht ins Marketing passt.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Button asChild size="lg" className="gap-2">
              <a href="mailto:kontakt@nerdiction.de?subject=Kooperationsanfrage%20-%20Nerdiction">
                <Mail className="size-4" />
                Kooperation anfragen
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link href="/mediadaten">
                <FileText className="size-4" />
                Mediadaten
              </Link>
            </Button>
          </div>

          <div className="hero-rule" />
        </header>

        <section aria-labelledby="zusagen" className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-3">
            <h2
              id="zusagen"
              className="font-serif text-2xl font-semibold tracking-tight"
            >
              Was wir zusagen
            </h2>
            <p className="text-muted-foreground">
              Drei Punkte, die für jede Zusammenarbeit gelten, unabhängig vom
              Budget.
            </p>
            <p className="text-sm text-muted-foreground">
              Reichweitenzahlen nennen wir auf Anfrage und mit Quelle.{" "}
              <Link
                href="/mediadaten"
                className="text-primary hover:underline"
              >
                Zu den Mediadaten
              </Link>
            </p>
          </div>

          <ul className="divide-y divide-border border-y border-border">
            {promises.map((promise) => (
              <li key={promise} className="flex items-start gap-3 py-4">
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-muted-foreground">{promise}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="leistungen" className="space-y-6">
          <div className="space-y-2">
            <h2
              id="leistungen"
              className="font-serif text-2xl font-semibold tracking-tight md:text-3xl"
            >
              Leistungen
            </h2>
            <p className="max-w-2xl text-muted-foreground">
              Einzelne Tests oder eine Kampagne zum Produktstart. Der Umfang
              richtet sich nach dem Produkt, nicht nach einem Paketplan.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="grid gap-4 py-8 md:grid-cols-[3rem_1fr_auto] md:gap-8"
              >
                <span
                  className="font-serif text-2xl text-muted-foreground tabular-nums"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-primary">
                          –
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={service.ctaHref}
                  className="inline-flex items-center gap-1 self-start text-sm font-medium text-primary hover:underline md:pt-1"
                >
                  {service.ctaText}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="ablauf" className="space-y-6">
          <div className="space-y-2">
            <h2
              id="ablauf"
              className="font-serif text-2xl font-semibold tracking-tight md:text-3xl"
            >
              Ablauf
            </h2>
            <p className="max-w-2xl text-muted-foreground">
              Von der Anfrage bis zur Auswertung sind es sechs Schritte. Bei
              jedem Schritt steht fest, wer was liefert.
            </p>
          </div>

          <ol className="space-y-8">
            {processSteps.map((step) => (
              <li
                key={step.step}
                className="grid gap-3 border-t border-border pt-6 md:grid-cols-[4rem_1fr] md:gap-8"
              >
                <span className="font-serif text-3xl font-semibold text-primary/70 tabular-nums">
                  {String(step.step).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-muted-foreground">
                    {step.description}
                  </p>
                  <details className="group mt-3">
                    <summary className="flex cursor-pointer items-center gap-2 text-sm font-medium text-primary hover:text-primary/80">
                      Details
                      <ArrowRight
                        className="size-4 transition-transform group-open:rotate-90"
                        aria-hidden="true"
                      />
                    </summary>
                    <ul className="mt-2 space-y-1 pl-4 text-sm text-muted-foreground">
                      {step.details.map((detail) => (
                        <li key={detail} className="list-disc leading-relaxed">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </details>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="prinzipien" className="space-y-6">
          <h2
            id="prinzipien"
            className="font-serif text-2xl font-semibold tracking-tight md:text-3xl"
          >
            Prinzipien
          </h2>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {principles.map((item) => (
              <div key={item.title} className="space-y-1">
                <dt className="flex items-center gap-2 font-semibold text-foreground">
                  <Shield
                    className="size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {item.title}
                </dt>
                <dd className="text-sm text-muted-foreground">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="faq" className="space-y-6">
          <h2
            id="faq"
            className="font-serif text-2xl font-semibold tracking-tight md:text-3xl"
          >
            Häufige Fragen
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={item.question} value={`faq-${index}`}>
                <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section>
          <Card className="p-8 md:p-10">
            <h2 className="font-serif text-2xl font-semibold tracking-tight md:text-3xl">
              Kooperation starten
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Schreiben Sie eine kurze Mail mit Produkt, Ziel und Zeitrahmen.
              Sie erhalten eine Rückmeldung mit Vorschlag und Termin.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="gap-2">
                <a href="mailto:kontakt@nerdiction.de?subject=Kooperationsanfrage%20-%20Nerdiction">
                  <Mail className="size-4" />
                  Anfrage senden
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <Link href="/mediadaten">
                  <FileText className="size-4" />
                  Mediadaten
                </Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Oder direkt an die Fachredaktion:{" "}
              <a
                href="mailto:review@nerdiction.de"
                className="text-primary hover:underline"
              >
                Games
              </a>{" "}
              ·{" "}
              <a
                href="mailto:hardware@nerdiction.de"
                className="text-primary hover:underline"
              >
                Hardware
              </a>{" "}
              ·{" "}
              <a
                href="mailto:content@nerdiction.de"
                className="text-primary hover:underline"
              >
                Sponsored Content
              </a>
            </p>
          </Card>
        </section>

        <div className="pt-4">
          <Button variant="ghost" asChild className="gap-2">
            <Link href="/">
              <ArrowLeft className="size-4" />
              Zurück zur Startseite
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
