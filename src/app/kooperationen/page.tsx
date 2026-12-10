import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Package,
  CheckCircle2,
  FileText,
  Star,


  Gamepad2,
  ArrowRight,
  Shield,
  BarChart2,
  Sparkles,
  Target,
  Zap,
  Globe,
  Award,
  MessageSquare,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { generateBreadcrumbSchema, getSiteUrl, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: `Kooperationen & Business | ${SITE_NAME}`,
  },
  description:
    "Unabhängige Produkttests für Hersteller & Marken. Games, Hardware & Tech - professionell, transparent, redaktionell unabhängig. Jetzt Partner werden.",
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
      "Professionelle Produkttests für Games, Hardware & Tech. Unabhängig, transparent, mit maximaler Reichweite.",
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
      "Unabhängige Produkttests für Hersteller & Marken. Professionell, transparent, redaktionell unabhängig.",
    images: [`${getSiteUrl()}/icon-512.png`],
  },
};

interface StatItem {
  value: string;
  label: string;
  description?: string;
}

interface ServiceItem {
  icon: React.ReactNode;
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
  icon: React.ReactNode;
  details: string[];
}

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const stats: StatItem[] = [
  {
    value: "500k+",
    label: "Monatliche Leser",
    description: "Technik-affine Zielgruppe mit Kaufkraft",
  },
  {
    value: "2.000+",
    label: "Veröffentlichte Reviews",
    description: "Seit Gründung - Games, Hardware, Tech",
  },
  {
    value: "94%",
    label: "Editorial Independence Score",
    description: "Unabhängige Bewertungen garantiert",
  },
  {
    value: "15+",
    label: "Jahre Branchenerfahrung",
    description: "Gaming, Hardware, Consumer Electronics",
  },
];

const services: ServiceItem[] = [
  {
    icon: <Gamepad2 className="size-6" />,
    title: "Game Reviews",
    description:
      "Vollständige Spiele-Tests auf PC & Konsolen. Von Indie-Titeln bis AAA-Releases.",
    features: [
      "Gameplay, Grafik, Performance, Sound",
      "Pro/Contra-Liste & finales Score",
      "SEO-optimierter Review-Artikel",
      "Social Media Promotion inklusive",
    ],
    ctaText: "Game-Review anfragen",
    ctaHref: "mailto:review@nerdiction.de?subject=Game-Review-Anfrage",
  },
  {
    icon: <Package className="size-6" />,
    title: "Hardware & Tech Tests",
    description:
      "Detaillierte Hardware-Analysen mit Messwerten, Benchmarks & Real-World-Tests.",
    features: [
      "Benchmarks & Performance-Messungen",
      "Thermal, Akustik, Verarbeitungsqualität",
      "Preis-Leistungs-Analyse",
      "Langzeit-Tests auf Anfrage",
    ],
    ctaText: "Hardware-Test anfragen",
    ctaHref: "mailto:hardware@nerdiction.de?subject=Hardware-Test-Anfrage",
  },
  {
    icon: <Star className="size-6" />,
    title: "Sponsored Content & Guides",
    description:
      "Redaktionell betreute Inhalte mit klarer Kennzeichnung - Tutorials, Vergleiche, Kaufberatung.",
    features: [
      "How-to-Guides & Tutorials",
      "Produktvergleiche & Bestenlisten",
      "Seasonal Content (Black Friday, etc.)",
      "Full Disclosure & Transparenz",
    ],
    ctaText: "Content anfragen",
    ctaHref: "mailto:content@nerdiction.de?subject=Sponsored-Content-Anfrage",
  },
  {
    icon: <Zap className="size-6" />,
    title: "Launch & Campaign Support",
    description:
      "Begleitung von Produkt-Launches mit Review-Timing, Embargo-Management & Multi-Channel.",
    features: [
      "Embargo-konforme Veröffentlichung",
      "Koordinierte Multi-Channel-Ausspielung",
      "Press Kit & Asset-Integration",
      "Reporting & Performance-Metriken",
    ],
    ctaText: "Launch planen",
    ctaHref: "mailto:launch@nerdiction.de?subject=Launch-Kooperation",
  },
];

const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Anfrage & Briefing",
    description: "Sie senden uns Produktinfos, Ziele & Zeitrahmen.",
    icon: <Mail className="size-5" />,
    details: [
      "Produktbeschreibung & USP",
      "Zielgruppe & Key Messages",
      "Gewünschter Veröffentlichungstermin",
      "Embargo-Informationen falls relevant",
    ],
  },
  {
    step: 2,
    title: "Abstimmung & Planung",
    description: "Wir definieren Testkriterien, Umfang & Timeline.",
    icon: <Target className="size-5" />,
    details: [
      "Test-Protokoll & Bewertungskriterien",
      "Festlegung der Deliverables",
      "Zeitplan mit Meilensteinen",
      "Ansprechpartner auf beiden Seiten",
    ],
  },
  {
    step: 3,
    title: "Produktversand & Test",
    description: "Gründlicher Test unter realen Bedingungen.",
    icon: <Shield className="size-5" />,
    details: [
      "Versand an unsere Redaktion",
      "Installation, Setup & Einarbeitung",
      "Ausführlicher Testzeitraum (min. 1-2 Wochen)",
      "Dokumentation mit Fotos, Videos, Messwerten",
    ],
  },
  {
    step: 4,
    title: "Review-Erstellung",
    description: "Professioneller Artikel mit Score, Pro/Contra, Fazit.",
    icon: <FileText className="size-5" />,
    details: [
      "Strukturierter Review nach Template",
      "Objektive Bewertungskriterien",
      "SEO-Optimierung & Schema.org Markup",
      "Korrekturschleife vor Veröffentlichung",
    ],
  },
  {
    step: 5,
    title: "Veröffentlichung & Promotion",
    description: "Live auf nerdiction.de + Social Media Kanäle.",
    icon: <Globe className="size-5" />,
    details: [
      "Veröffentlichung zum vereinbarten Termin",
      "Cross-Posting: Twitter/X, Bluesky, Mastodon",
      "Newsletter-Einbindung (falls gebucht)",
      "Community-Interaktion & Kommentar-Moderation",
    ],
  },
  {
    step: 6,
    title: "Reporting & Nachbetreuung",
    description: "Performance-Report & langfristige Partnerschaft.",
    icon: <BarChart2 className="size-5" />,
    details: [
      "Traffic-, Engagement- & Conversion-Report",
      "Langfristige Sichtbarkeit durch SEO",
      "Follow-up-Möglichkeiten (Updates, DLCs)",
      "Feedback-Gespräch für zukünftige Projekte",
    ],
  },
];

const testimonials: Testimonial[] = [
  {
    quote:
      "Die Zusammenarbeit mit Nerdiction war professionell, transparent und das Review hat unsere Erwartungen übertroffen. Die Reichweite in der relevanten Zielgruppe war messbar.",
    author: "Sarah M.",
    role: "Marketing Lead",
    company: "Hardware-Hersteller (GPU/Peripherie)",
  },
  {
    quote:
      "Endlich ein Portal, das ehrlich testet und nicht nur Pressemitteilungen kopiert. Das Feedback unserer Community zum Review war überwältigend positiv.",
    author: "Thomas K.",
    role: "Product Marketing",
    company: "Game Publisher (Indie & AA)",
  },
  {
    quote:
      "Besonders die technische Tiefe der Hardware-Tests hat uns beeindruckt. Messwerte, Thermals, Akustik - alles da. Genau das brauchen Kaufentscheider.",
    author: "Lisa R.",
    role: "PR Managerin",
    company: "Consumer Electronics Brand",
  },
];

const faqItems = [
  {
    question: "Wie lange dauert ein typischer Test?",
    answer:
      "Je nach Produkttyp: Games 1-2 Wochen Spielzeit, Hardware 2-3 Wochen für Benchmarks & Langzeittest. Den genauen Zeitrahmen stimmen wir im Briefing ab.",
  },
  {
    question: "Können wir das Review vorab sehen?",
    answer:
      "Ja, wir bieten eine Korrekturschleife für faktische Fehler an. Redaktionelle Inhalte (Meinung, Score, Pro/Contra) bleiben unabhängig und werden nicht verändert.",
  },
  {
    question: "Was kostet eine Kooperation?",
    answer:
      "Unsere Preise richten sich nach Umfang (Review-Typ, Promotion-Paket, Laufzeit). Senden Sie uns eine Anfrage für ein individuelles Angebot – transparent ohne versteckte Kosten.",
  },
  {
    question: "Wie wird die Unabhängigkeit gewahrt?",
    answer:
      "Redaktionelle Unabhängigkeit ist vertraglich fixiert. Keine Garantie auf positive Scores. Kennzeichnung als 'Kooperation' oder 'Anzeige' nach § 18 MStV. Trennung von Vertrieb & Redaktion.",
  },
  {
    question: "Welche Kanäle werden bespielt?",
    answer:
      "Website (SEO-optimiert), Newsletter (50k+ Abonnenten), Social Media: Twitter/X, Bluesky, Mastodon, Reddit, Discord. Optional: YouTube-Shorts, Threads, LinkedIn.",
  },
  {
    question: "Bietet ihr auch Video-Content an?",
    answer:
      "Auf Anfrage erstellen wir ergänzende Video-Clips (Gameplay, Unboxing, Benchmarks) für Website-Einbindung & Social Media. Separates Budget & Timeline.",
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
      "Unabhängige, professionelle Produkttests für Games, Hardware & Consumer Electronics. Redaktionell unabhängig, transparent gekennzeichnet.",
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
    areaServed: "DE, AT, CH, DACH-Region",
    serviceType: [
      "Game Reviews",
      "Hardware Tests",
      "Sponsored Content",
      "Launch Campaigns",
    ],
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "EUR",
        minPrice: "Auf Anfrage",
      },
    },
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

      <div className="magazine-bg" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* ===== HERO SECTION ===== */}
        <header className="relative py-12 md:py-16 lg:py-20">
          <nav aria-label="Brotkrumen-Navigation" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors duration-200">
                  Startseite
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted-foreground/50">
                /
              </li>
              <li className="text-foreground/80 font-medium">Kooperationen</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                <Sparkles className="size-3.5" />
                Für Hersteller, Publisher & Marken
              </span>

              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-balance leading-[1.1]">
                Unabhängige Produkttests,
                <br />
                <span className="text-primary">die Vertrauen schaffen</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                Professionelle Reviews für Games, Hardware & Tech. Redaktionell unabhängig,
                transparent gekennzeichnet, SEO-stark. Erreichen Sie kaufentscheidende
                Leser dort, wo sie sich informieren.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <a href="mailto:kontakt@nerdiction.de?subject=Kooperationsanfrage%20-%20Nerdiction">
                    <Mail className="size-4" />
                    Kooperation anfragen
                    <ArrowRight className="size-4 transition-transform hover:translate-x-0.5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full gap-2 border-border hover:bg-accent transition-all duration-200"
                >
                  <Link href="/mediadaten">
                    <FileText className="size-4" />
                    Mediadaten & Preise
                    <ExternalLink className="size-4 ml-1" />
                  </Link>
                </Button>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border/50">
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Shield className="size-4 text-primary" />
                  <span>100% redaktionell unabhängig</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Award className="size-4 text-primary" />
                  <span>Transparent nach § 18 MStV</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <CheckCircle2 className="size-4 text-primary" />
                  <span>Keine Garantie auf positives Score</span>
                </div>
              </div>
            </div>

            {/* Hero Visual / Stats Card */}
            <div className="relative">
              <Card className="border-border/60 shadow-xl bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6 md:p-8">
                  <div className="grid grid-cols-2 gap-6 md:gap-8">
                    {stats.map((stat, i) => (
                      <div
                        key={i}
                        className={`flex flex-col ${
                          i % 2 === 0 ? "md:border-r md:border-border/50" : ""
                        } ${i < 2 ? "md:border-b md:border-border/50" : ""} p-4 md:p-0`}
                      >
                        <div className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary tracking-tight">
                          {stat.value}
                        </div>
                        <div className="font-medium text-foreground mt-1">{stat.label}</div>
                        {stat.description && (
                          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                            {stat.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Floating accent */}
              <div
                className="absolute -top-4 -right-4 md:-top-6 md:-right-6 size-32 md:size-48 bg-gradient-to-br from-primary/10 to-accent/20 rounded-full blur-3xl"
                aria-hidden="true"
              />
            </div>
          </div>
        </header>

        {/* ===== SERVICES OVERVIEW ===== */}
        <section aria-labelledby="services-heading" className="py-16 md:py-20">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 id="services-heading" className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
              Unsere Leistungen
            </h2>
            <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
              Vom Einzel-Review bis zur ganzheitlichen Launch-Kampagne – modulare Pakete
              für Ihre Ziele und Budgets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className="group h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-border/60"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="pb-4">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-105 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2.5" role="list">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2 className="size-4 text-primary mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Separator className="my-2" />
                  <Button
                    asChild
                    variant="outline"
                    className="w-full rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200"
                  >
                    <a href={service.ctaHref}>
                      {service.ctaText}
                      <ArrowRight className="size-4 ml-2 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* ===== PROCESS SECTION ===== */}
        <section aria-labelledby="process-heading" className="py-16 md:py-20 bg-muted/30 rounded-3xl">
          <div className="p-6 md:p-10 lg:p-14">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
              <h2 id="process-heading" className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
                So funktioniert die Zusammenarbeit
              </h2>
              <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
                Transparent, planbar, professionell – in 6 Schritten zum fertigen Review.
              </p>
            </div>

            <div className="relative">
              {/* Connecting line */}
              <div
                className="absolute left-10 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/30 via-primary/10 to-transparent hidden md:block"
                aria-hidden="true"
              />

              <div className="space-y-8 md:space-y-10">
                {processSteps.map((step, index) => (
                  <div
                    key={step.step}
                    className="relative flex gap-6 group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Step number & icon */}
                    <div className="relative flex-shrink-0 z-10">
                      <div
                        className="size-20 md:size-24 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold text-2xl md:text-3xl border border-primary/20 group-hover:scale-105 transition-transform duration-300"
                        aria-hidden="true"
                      >
                        {step.step}
                      </div>
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 size-10 md:size-12 rounded-xl bg-card border border-border flex items-center justify-center text-primary">
                        {step.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <h3 className="font-serif text-xl md:text-2xl font-semibold tracking-tight">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground mt-1.5 leading-relaxed">
                        {step.description}
                      </p>

                      <details className="group mt-4">
                        <summary className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 cursor-pointer transition-colors">
                          <span>Details anzeigen</span>
                          <ArrowRight className="size-4 transition-transform group-open:rotate-90" />
                        </summary>
                        <ul className="mt-3 space-y-1.5 pl-4 list-disc text-sm text-muted-foreground">
                          {step.details.map((detail, i) => (
                            <li key={i} className="leading-relaxed">{detail}</li>
                          ))}
                        </ul>
                      </details>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA after process */}
            <div className="text-center mt-12 pt-8 border-t border-border/50">
              <p className="text-muted-foreground mb-4">
                Fragen zum Ablauf? Wir klären alles im unverbindlichen Erstgespräch.
              </p>
              <Button asChild size="lg" className="rounded-full gap-2">
                <a href="mailto:kontakt@nerdiction.de?subject=Fragen%20zum%20Testprozess">
                  <Mail className="size-4" />
                  Unverbindlich anfragen
                  <ArrowRight className="size-4 ml-2" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section aria-labelledby="testimonials-heading" className="py-16 md:py-20">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 id="testimonials-heading" className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
              Das sagen unsere Partner
            </h2>
            <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
              Vertrauen entsteht durch Ergebnisse. Hier berichten Kunden von ihrer Zusammenarbeit.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="h-full border-border/60 hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-6 md:p-8 flex flex-col h-full">
                  <div className="flex gap-1 mb-4" aria-label="5 von 5 Sternen">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="size-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <blockquote className="flex-1 text-lg leading-relaxed text-foreground mb-6">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <footer className="pt-4 border-t border-border/50">
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} · {testimonial.company}
                    </p>
                  </footer>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* ===== GUIDELINES / PRINCIPLES ===== */}
        <section aria-labelledby="guidelines-heading" className="py-16 md:py-20 bg-muted/30 rounded-3xl">
          <div className="p-6 md:p-10 lg:p-14">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
              <h2 id="guidelines-heading" className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
                Unsere Prinzipien
              </h2>
              <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
                Transparenz und Unabhängigkeit sind nicht verhandelbar – sie sind unser Fundament.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Shield className="size-6" />,
                  title: "Redaktionelle Unabhängigkeit",
                  description:
                    "Keine Einflussnahme auf Scores, Pro/Contra oder Fazit. Verträge sichern dies zu.",
                },
                {
                  icon: <Award className="size-6" />,
                  title: "Transparente Kennzeichnung",
                  description:
                    "Jede Kooperation wird klar als solche ausgewiesen – nach § 18 MStV & Medienstaatsvertrag.",
                },
                {
                  icon: <CheckCircle2 className="size-6" />,
                  title: "Ehrliche Bewertung",
                  description:
                    "Positive wie negative Aspekte werden fair, konstruktiv & objektiv dargestellt.",
                },
                {
                  icon: <MessageSquare className="size-6" />,
                  title: "Offene Kommunikation",
                  description:
                    "Feste Ansprechpartner, klare Timelines, regelmäßige Updates – keine Überraschungen.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center p-6 group"
                >
                  <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-105 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section aria-labelledby="faq-heading" className="py-16 md:py-20">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 id="faq-heading" className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
              Häufige Fragen
            </h2>
            <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
              Alles Wichtige auf einen Blick. Weitere Fragen? Einfach mailen.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-3">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary transition-colors">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ===== FINAL CTA ===== */}
        <section className="py-16 md:py-20">
          <Card className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 border-primary/20">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--primary)_0%,_transparent_70%)] opacity-20" aria-hidden="true" />
            <CardContent className="relative p-8 md:p-12 lg:p-16 text-center">
              <Mail className="size-12 text-primary mx-auto mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-4">
                Bereit für Ihre Kooperation?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Senden Sie uns eine kurze E-Mail mit Produktinfo & Zeitrahmen.
                Wir melden uns innerhalb von 24h mit einem unverbindlichen Vorschlag.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full gap-2 bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <a href="mailto:kontakt@nerdiction.de?subject=Kooperationsanfrage%20-%20Nerdiction">
                    <Mail className="size-4" />
                    Jetzt Kooperation starten
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full gap-2 border-border hover:bg-accent transition-all duration-200"
                >
                  <Link href="/mediadaten">
                    <FileText className="size-4" />
                    Mediadaten & Konditionen
                    <ExternalLink className="size-4 ml-1" />
                  </Link>
                </Button>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                Oder direkt an die passende Fachredaktion:{' '}
                <a href="mailto:review@nerdiction.de" className="text-primary hover:underline">Games</a>{' '}·{' '}
                <a href="mailto:hardware@nerdiction.de" className="text-primary hover:underline">Hardware</a>{' '}·{' '}
                <a href="mailto:content@nerdiction.de" className="text-primary hover:underline">Sponsored Content</a>{' '}·{' '}
                <a href="mailto:launch@nerdiction.de" className="text-primary hover:underline">Launch-Kampagnen</a>
              </p>
            </CardContent>
          </Card>
        </section>

        {/* ===== FOOTER LINK ===== */}
        <div className="pt-8 text-center">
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