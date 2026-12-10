import type { Metadata } from "next";
import { RecommendationsSection } from "@/components/recommendations";

export const metadata: Metadata = {
  title: "Empfehlungen | Nerdiction",
  description:
    "Persönliche Empfehlungen aus unseren Tests — abgestimmt auf deine Bewertungen, Lesezeichen und abonnierten Kategorien.",
};

export default function EmpfehlungenPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="sr-only">Empfehlungen für dich</h1>
      <RecommendationsSection title="Empfehlungen für dich" limit={20} />
    </div>
  );
}
