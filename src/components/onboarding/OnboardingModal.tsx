"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Check, ArrowRight, Sparkles, Gamepad2, Clapperboard, Tv, Keyboard } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReviewCategory } from "@prisma/client";
import type { LucideIcon } from "lucide-react";

const CATEGORIES: { value: ReviewCategory; label: string; description: string; icon: LucideIcon }[] = [
  { value: "GAMES" as ReviewCategory, label: "Games", description: "PC & Konsolen-Spiele", icon: Gamepad2 },
  { value: "MOVIES" as ReviewCategory, label: "Filme", description: "Kino & Streaming", icon: Clapperboard },
  { value: "SERIES" as ReviewCategory, label: "Serien", description: "TV & Streaming-Serien", icon: Tv },
  { value: "HARDWARE" as ReviewCategory, label: "Hardware", description: "GPU, CPU, Peripherie", icon: Keyboard },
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

  const handleSkip = useCallback(() => {
    localStorage.setItem(ONBOARDING_KEY, "true");
    onClose();
  }, [onClose]);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      handleSkip();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md gap-0 overflow-hidden p-0 shadow-2xl">
        {/* Header */}
        <div className="flex flex-col items-center space-y-4 p-6 pb-2 text-center">
          <div className="inline-flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Sparkles className="size-8" aria-hidden="true" />
          </div>
          <DialogTitle className="font-serif text-2xl font-semibold tracking-tight">
            Willkommen bei Nerdiction!
          </DialogTitle>
          <DialogDescription className="leading-relaxed">
            Wähle bis zu 3 Kategorien, die dich interessieren. Wir kuratieren deinen Feed und senden dir passende Reviews.
          </DialogDescription>
        </div>

        {/* Category Selection */}
        <div className="px-6 pb-4">
          <div className="grid gap-3" role="group" aria-label="Kategorien auswählen">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategories.includes(cat.value);
              const isDisabled = !isSelected && selectedCategories.length >= 3;
              const Icon = cat.icon;

              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => toggleCategory(cat.value)}
                  disabled={isDisabled}
                  className={cn(
                    "group relative flex items-center gap-4 rounded-xl border-2 p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/50 hover:bg-accent/30",
                    isDisabled && "cursor-not-allowed opacity-50"
                  )}
                  aria-pressed={isSelected}
                >
                  <Icon className="size-6 shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block truncate font-medium text-foreground">{cat.label}</span>
                    <span className="block truncate text-xs text-muted-foreground">{cat.description}</span>
                  </span>
                  <span className="flex-shrink-0">
                    {isSelected ? (
                      <Check className="size-5 text-primary" aria-hidden="true" />
                    ) : (
                      <span className="block size-5 rounded-full border-2 border-border transition-colors group-hover:border-primary/50" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedCategories.length > 0 && (
            <p className="mt-4 text-center text-sm text-muted-foreground" aria-live="polite">
              {selectedCategories.length} von 3 gewählt
            </p>
          )}

          {error && (
            <div role="alert" className="mt-4 rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="space-y-3 border-t border-border p-4">
          <Button
            onClick={handleSubmit}
            disabled={selectedCategories.length === 0 || isSubmitting}
            className="w-full"
            size="lg"
          >
            {isSubmitting ? (
              <>
                <svg className="mr-2 h-4 w-4 animate-spin" viewBox="0 0 24 24" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
                {success ? "Gespeichert!" : "Speichern…"}
              </>
            ) : (
              <>
                Feed personalisieren
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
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
      </DialogContent>
    </Dialog>
  );
}
