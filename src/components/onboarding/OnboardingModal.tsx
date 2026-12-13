"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReviewCategory } from "@prisma/client";

const CATEGORIES: { value: ReviewCategory; label: string; description: string; icon: string }[] = [
  { value: "GAMES" as ReviewCategory, label: "Games", description: "PC & Konsolen-Spiele", icon: "🎮" },
  { value: "MOVIES" as ReviewCategory, label: "Filme", description: "Kino & Streaming", icon: "🎬" },
  { value: "SERIES" as ReviewCategory, label: "Serien", description: "TV & Streaming-Serien", icon: "📺" },
  { value: "HARDWARE" as ReviewCategory, label: "Hardware", description: "GPU, CPU, Peripherie", icon: "⌨️" },
];

const ONBOARDING_KEY = "nerdiction-onboarding-complete";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OnboardingModal({ isOpen, onClose }: OnboardingModalProps) {
  const [selectedCategories, setSelectedCategories] = useState<ReviewCategory[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const toggleCategory = useCallback((category: ReviewCategory) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((c) => c !== category);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, category];
    });
  }, []);

  const handleSubmit = async () => {
    if (selectedCategories.length === 0) {
      setError("Bitte wähle mindestens eine Kategorie.");
      return;
    }
    setIsSubmitting(true);
    setError(null);

    try {
      const results = await Promise.all(
        selectedCategories.map((category) =>
          fetch("/api/me/categories/subscriptions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ category }),
          }).then((res) => ({ category, ok: res.ok }))
        )
      );

      const failed = results.filter((r) => !r.ok);
      if (failed.length > 0) {
        throw new Error(`Fehler bei ${failed.map((f) => f.category).join(", ")}`);
      }

      localStorage.setItem(ONBOARDING_KEY, "true");
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ein Fehler ist aufgetreten. Bitte versuche es später erneut.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkip = () => {
    localStorage.setItem(ONBOARDING_KEY, "true");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={handleSkip}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-2xl overflow-hidden animate-in fade-in-0 zoom-in-95 duration-200">
        {/* Header */}
        <div className="relative overflow-hidden p-6">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
          <div className="relative flex flex-col items-center text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary">
              <Sparkles className="size-8" />
            </div>
            <div>
              <h1 id="onboarding-title" className="font-serif text-2xl font-semibold tracking-tight">
                Willkommen bei Nerdiction!
              </h1>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Wähle bis zu 3 Kategorien, die dich interessieren. Wir kuratieren deinen Feed und senden dir passende Reviews.
              </p>
            </div>
          </div>
        </div>

        {/* Category Selection */}
        <div className="px-6 pb-4">
          <div className="grid gap-3" role="group" aria-label="Kategorien auswählen">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategories.includes(cat.value);
              const isDisabled = !isSelected && selectedCategories.length >= 3;

              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => toggleCategory(cat.value)}
                  disabled={isDisabled}
                  className={cn(
                    "relative group flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 active:scale-[0.98]",
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/50 hover:bg-accent/30",
                    isDisabled && "opacity-50 cursor-not-allowed"
                  )}
                  aria-pressed={isSelected}
                  aria-disabled={isDisabled}
                >
                  <span className="text-3xl" aria-hidden="true">{cat.icon}</span>
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-medium text-foreground truncate">{cat.label}</p>
                    <p className="text-xs text-muted-foreground truncate">{cat.description}</p>
                  </div>
                  <div className="flex-shrink-0">
                    {isSelected ? (
                      <Check className="size-5 text-primary" aria-hidden="true" />
                    ) : (
                      <div className="size-5 rounded-full border-2 border-border group-hover:border-primary/50 transition-colors" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {selectedCategories.length > 0 && (
            <p className="mt-4 text-center text-sm text-muted-foreground">
              {selectedCategories.length} von 3 gewählt
            </p>
          )}

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive">
              {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border p-4 space-y-3">
          <Button
            onClick={handleSubmit}
            disabled={selectedCategories.length === 0 || isSubmitting}
            className="w-full"
            size="lg"
          >
            {isSubmitting ? (
              <>
                <svg className="mr-2 h-4 w-4 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
                {success ? "Gespeichert!" : "Speichern…"}
              </>
            ) : (
              <>
                Feed personalisieren
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>

          <Button
            onClick={handleSkip}
            variant="ghost"
            className="w-full text-sm"
            disabled={isSubmitting}
          >
            Überspringen
          </Button>
        </div>
      </div>
    </div>
  );
}