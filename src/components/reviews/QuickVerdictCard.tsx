"use client";

import { Check, X, Star, Target, Zap, Shield } from "lucide-react";
import type { FC } from "react";

export interface QuickVerdictData {
  score: number;
  pros: string[];
  cons: string[];
  verdict: string;
  isEn: boolean;
}

const VERDICT_LABELS = {
  de: {
    outstanding: "Phänomenal",
    excellent: "Hervorragend",
    good: "Gut",
    satisfactory: "Befriedigend",
    average: "Durchschnittlich",
    disappointing: "Enttäuschend",
    quickVerdict: "Kurzfazit",
    topPro: "Top Vorteil",
    topCon: "Hauptkritik",
    buyRecommendation: "Kaufempfehlung",
    conditionalRecommendation: "Bedingte Empfehlung",
    notRecommended: "Nicht empfohlen",
  },
  en: {
    outstanding: "Outstanding",
    excellent: "Excellent",
    good: "Good",
    satisfactory: "Satisfactory",
    average: "Average",
    disappointing: "Disappointing",
    quickVerdict: "Quick Verdict",
    topPro: "Top Pro",
    topCon: "Main Con",
    buyRecommendation: "Recommended",
    conditionalRecommendation: "Conditional",
    notRecommended: "Not Recommended",
  },
};

function getVerdictKey(score: number): keyof typeof VERDICT_LABELS.de {
  if (score >= 90) return "outstanding";
  if (score >= 80) return "excellent";
  if (score >= 70) return "good";
  if (score >= 60) return "satisfactory";
  if (score >= 50) return "average";
  return "disappointing";
}

function getRecommendationKey(score: number): keyof typeof VERDICT_LABELS.de {
  if (score >= 70) return "buyRecommendation";
  if (score >= 50) return "conditionalRecommendation";
  return "notRecommended";
}

function getScoreColor(score: number): string {
  if (score >= 90) return "var(--chart-3)";
  if (score >= 75) return "var(--chart-2)";
  if (score >= 50) return "var(--chart-4)";
  if (score >= 25) return "var(--chart-1)";
  return "var(--chart-1)";
}

function getRecommendationIcon(key: string) {
  switch (key) {
    case "buyRecommendation":
      return <Check className="size-4 text-success" aria-hidden="true" />;
    case "conditionalRecommendation":
      return <Target className="size-4 text-warning" aria-hidden="true" />;
    default:
      return <X className="size-4 text-destructive" aria-hidden="true" />;
  }
}

interface QuickVerdictCardProps extends QuickVerdictData {
  stickyOnMobile?: boolean;
}

export const QuickVerdictCard: FC<QuickVerdictCardProps> = ({
  score,
  pros,
  cons,
  verdict,
  isEn,
  stickyOnMobile = false,
}) => {
  const labels = isEn ? VERDICT_LABELS.en : VERDICT_LABELS.de;
  const verdictKey = getVerdictKey(score);
  const recommendationKey = getRecommendationKey(score);
  const scoreColor = getScoreColor(score);
  const topPro = pros[0];
  const topCon = cons[0];

  const stickyClasses = stickyOnMobile
    ? "sticky top-16 z-40 md:static md:sticky md:top-4 md:z-50"
    : "";

  return (
    <section
      className={`mx-auto max-w-6xl px-4 md:px-6 lg:px-8 mt-6 ${stickyClasses}`}
      aria-labelledby="quick-verdict-heading"
    >
      <div className="rounded-xl border border-border bg-card shadow-sm md:shadow-none">
        <div className="p-4 md:p-6">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 id="quick-verdict-heading" className="kicker text-sm font-semibold">
              {labels.quickVerdict}
            </h2>
            <div className="flex items-center gap-2">
              <div
                className="relative flex h-10 w-10 items-center justify-center rounded-full"
                style={{
                  backgroundColor: `${scoreColor}20`,
                }}
              >
                <span className="font-bold text-lg tabular-nums text-foreground">{score}</span>
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-medium whitespace-nowrap text-muted-foreground">
                  /100
                </span>
              </div>
            </div>
          </div>

          {/* Main Verdict */}
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl" style={{ backgroundColor: `${scoreColor}15` }}>
              <span className="text-2xl font-bold text-foreground">
                {score}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-serif text-lg font-semibold tracking-tight mb-1">
                {verdict}
              </p>
              <p className="text-sm text-muted-foreground mb-3">
                {labels[verdictKey]}
              </p>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-foreground" style={{
                  backgroundColor: `${scoreColor}15`,
                }}>
                  {getRecommendationIcon(recommendationKey)}
                  {labels[recommendationKey]}
                </span>
              </div>
            </div>
          </div>

          {/* Score Bar */}
          <div className="mt-4">
            <div className="relative h-2 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000 motion-reduce:transition-none"
                style={{
                  width: `${score}%`,
                  backgroundColor: scoreColor,
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>0</span>
              <span>25</span>
              <span>50</span>
              <span>75</span>
              <span>100</span>
            </div>
          </div>

          {/* Key Points */}
          {(topPro || topCon) && (
            <div className="mt-4 pt-4 border-t border-border space-y-3">
              {topPro && (
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <Star className="size-4 text-success" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="kicker text-xs font-semibold text-success mb-1">
                      {labels.topPro}
                    </p>
                    <p className="text-sm text-foreground/90 leading-relaxed">{topPro}</p>
                  </div>
                </div>
              )}
              {topCon && (
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <Zap className="size-4 text-destructive" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="kicker text-xs font-semibold text-destructive mb-1">
                      {labels.topCon}
                    </p>
                    <p className="text-sm text-foreground/90 leading-relaxed">{topCon}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Trust Badge */}
          <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-xs text-muted-foreground">
            <Shield className="size-3.5" aria-hidden="true" />
            <span>
              {isEn
                ? "Independent test · No paid placements · 100-point scale"
                : "Unabhängiger Test · Keine bezahlten Platzierungen · 100-Punkte-Skala"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};