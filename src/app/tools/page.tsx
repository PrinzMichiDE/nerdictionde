import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UserProfile } from "@/components/tools/UserProfile";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Kostenlose Werkzeuge für Streamer: Stream-Titel-Generator und Stream-Planer. Dazu Overlay-Generator, Chat-Commands und weitere OBS-Helfer unter Streaming-Tools.",
  alternates: {
    canonical: "/tools",
  },
};

const streamerTools = [
  {
    href: "/tools/title-generator",
    title: "Stream-Titel-Generator",
    description:
      "Schlägt Titel für den nächsten Stream vor, abhängig von Spiel, Thema und Stimmung.",
  },
  {
    href: "/tools/schedule-planner",
    title: "Stream-Planer",
    description:
      "Trägt Sendezeiten für die Woche ein, inklusive Wiederholungen und Tags.",
  },
];

const moreTools = [
  {
    href: "/streaming-tools",
    title: "Streaming-Tools",
    description:
      "Overlay-Generator, Chat-Commands, Alert-Setup, Countdown und Donation-Tracker als OBS-Browser-Quelle.",
  },
  {
    href: "/game-overlays",
    title: "Game-Overlays",
    description:
      "Fertige Overlays unter CC0 zum Herunterladen und direkten Einbinden.",
  },
];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-14 pb-16">
      <header className="space-y-3">
        <div className="flex items-start justify-between gap-6">
          <div className="space-y-3">
            <span className="kicker text-primary">Werkzeuge</span>
            <h1 className="font-serif text-4xl font-semibold tracking-tight md:text-5xl">
              Tools
            </h1>
            <p className="max-w-2xl text-muted-foreground">
              Kleine Helfer für Stream und Redaktion. Alles läuft im Browser,
              ohne Konto und ohne Installation.
            </p>
          </div>
          <UserProfile />
        </div>
        <div className="hero-rule mt-6" />
      </header>

      <section aria-labelledby="streamer-tools" className="space-y-6">
        <h2
          id="streamer-tools"
          className="font-serif text-2xl font-semibold tracking-tight"
        >
          Für Streamer
        </h2>

        <ol className="divide-y divide-border border-y border-border">
          {streamerTools.map((tool, index) => (
            <li key={tool.href}>
              <Link
                href={tool.href}
                className="group grid gap-2 py-6 sm:grid-cols-[3rem_1fr_auto] sm:items-baseline sm:gap-6"
              >
                <span
                  className="font-serif text-2xl text-muted-foreground tabular-nums"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="space-y-1">
                  <span className="block text-lg font-semibold text-foreground group-hover:text-primary">
                    {tool.title}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {tool.description}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Öffnen
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="more-tools" className="space-y-6">
        <h2
          id="more-tools"
          className="font-serif text-2xl font-semibold tracking-tight"
        >
          Overlays und weitere Werkzeuge
        </h2>

        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {moreTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col gap-2 bg-card p-6 transition-colors hover:bg-muted/50"
            >
              <span className="flex items-center justify-between text-lg font-semibold text-foreground group-hover:text-primary">
                {tool.title}
                <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="text-sm text-muted-foreground">
                {tool.description}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
