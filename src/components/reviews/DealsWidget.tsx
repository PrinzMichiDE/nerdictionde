"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bell, BellOff, Loader2, X, Check, ChevronDown, ChevronUp, AlertTriangle } from "lucide-react";
import { usePriceAlerts, PriceAlert } from "@/hooks/usePriceAlerts";
import { toast } from "@/hooks/use-toast";

interface Deal {
  id: string;
  title: string;
  price: number;
  originalPrice: number | null;
  discount: number | null;
  currency: string;
  url: string;
  source: string;
  asin: string | null;
}

interface PriceHistoryEntry {
  price: number;
  currency: string;
  source: string | null;
  recordedAt: Date | string;
}

interface DealsWidgetProps {
  deals: Deal[];
  priceHistory: PriceHistoryEntry[];
  reviewId: string;
}

function PriceAlertModal({
  reviewId,
  currentPrice,
  currency,
  onClose,
}: {
  reviewId: string;
  currentPrice: number;
  currency: string;
  onClose: () => void;
}) {
  const [targetPrice, setTargetPrice] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showEmail, setShowEmail] = useState(false);

  const { createAlert, isCreating } = usePriceAlerts(reviewId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(targetPrice);
    if (isNaN(price) || price <= 0) {
      setError("Bitte gib einen gültigen Preis ein");
      return;
    }
    if (price >= currentPrice) {
      setError("Der Zielpreis muss unter dem aktuellen Preis liegen");
      return;
    }
    setIsSubmitting(true);
    setError("");

    try {
      await createAlert({ targetPrice: price, email: email || undefined });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fehler beim Erstellen");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="price-alert-title">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-2xl animate-in fade-in-0 zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-4">
          <h2 id="price-alert-title" className="font-serif text-xl font-semibold">
            Preisalarm erstellen
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Schließen">
            <X className="size-4" />
          </Button>
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          Aktueller Preis: <span className="font-mono font-semibold text-foreground">{currentPrice.toLocaleString("de-DE", { minimumFractionDigits: 2 })} {currency.toUpperCase()}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="target-price">Zielpreis (€)</Label>
            <Input
              id="target-price"
              type="number"
              step="0.01"
              min="0.01"
              max={currentPrice - 0.01}
              placeholder={`z.B. ${(currentPrice * 0.9).toFixed(2)}`}
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              disabled={isSubmitting}
              className="text-right font-mono"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="notify-email"
              checked={showEmail}
              onChange={(e) => setShowEmail(e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Label htmlFor="notify-email" className="cursor-pointer text-sm">
              Auch per E-Mail benachrichtigen (falls nicht eingeloggt)
            </Label>
          </div>

          {showEmail && (
            <div className="space-y-2">
              <Label htmlFor="alert-email">E-Mail-Adresse</Label>
              <Input
                id="alert-email"
                type="email"
                placeholder="deine@email.de"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
                required={showEmail}
              />
            </div>
          )}

          {error && (
            <Alert variant="destructive" className="text-sm">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Fehler</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Abbrechen
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="size-4 mr-2 animate-spin" /> : <>Preisalarm erstellen <Bell className="size-4 ml-2" /></>}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function DealsWidget({ deals, priceHistory, reviewId }: DealsWidgetProps) {
  if (!deals || deals.length === 0) {
    if (!priceHistory || priceHistory.length === 0) return null;
  }

  const formatPrice = (price: number, currency: string) =>
    price.toLocaleString("de-DE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      currency,
    }) +
    " " +
    currency.toUpperCase();

  const currentPrice = deals[0]?.price ?? priceHistory[0]?.price ?? 0;
  const currency = deals[0]?.currency ?? priceHistory[0]?.currency ?? "EUR";

  const [showPriceAlertModal, setShowPriceAlertModal] = useState(false);
  const { alerts, fetchAlerts, deleteAlert } = usePriceAlerts(reviewId);

  return (
    <>
      <Card className="border border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-serif text-lg font-semibold tracking-tight">
            Preis &amp; Angebote
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowPriceAlertModal(true)}
            className="gap-1.5"
            aria-label="Preisalarm erstellen"
          >
            <Bell className="size-4" />
            Preisalarm
          </Button>
        </CardHeader>
        <CardContent className="space-y-4 p-0">
          {deals.length > 0 && (
            <section className="border-b border-border pb-4 mb-4">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3">
                Aktuelle Angebote
              </h3>
              <div className="space-y-3">
                {deals.map((deal) => (
                  <div
                    key={deal.id}
                    className="flex items-center gap-3 p-2 rounded-md bg-muted/50 hover:bg-muted/100 transition-colors"
                  >
                    <Link
                      href={deal.url}
                      target="_blank"
                      rel="nofollow sponsored"
                      className="flex-1 text-sm text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                    >
                      <span className="font-medium">{deal.title}</span>
                      <span className="ml-2 text-xs text-muted-foreground">
                        {deal.source}
                      </span>
                    </Link>
                    <span className="font-mono text-sm font-semibold">
                      {formatPrice(deal.price, deal.currency)}
                    </span>
                    {deal.discount && deal.discount > 0 && (
                      <Badge variant="secondary" className="ml-auto">
                        -{deal.discount}%
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {priceHistory.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3">
                Preisverlauf
              </h3>
              <div className="space-y-2">
                {priceHistory
                  .slice()
                  .reverse()
                  .slice(0, 6)
                  .map((entry) => (
                    <div
                      key={`${entry.recordedAt}-${entry.price}`}
                      className="flex items-center justify-between text-sm p-1.5 rounded-sm bg-muted/50"
                    >
                      <span className="text-muted-foreground">
                        {new Date(entry.recordedAt).toLocaleDateString("de-DE", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                      <span className="font-mono text-sm font-semibold">
                        {formatPrice(entry.price, entry.currency)}
                      </span>
                    </div>
                  ))}
              </div>
            </section>
          )}

          {/* Active Price Alerts */}
          {alerts.length > 0 && (
            <section className="border-t border-border pt-4">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                <Bell className="size-4 text-primary" />
                Deine Preisalarme
              </h3>
              <div className="space-y-2">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-center justify-between p-2 rounded-md bg-primary/5 border border-primary/20"
                  >
                    <div className="flex items-center gap-2">
                      <Bell className="size-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium">
                          Zielpreis: <span className="font-mono font-semibold">{alert.targetPrice.toLocaleString("de-DE", { minimumFractionDigits: 2 })} {currency.toUpperCase()}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {alert.notified ? "Bereits benachrichtigt" : "Wartet auf Preis"}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteAlert(alert.id)}
                      disabled={alert.notified}
                      aria-label="Preisalarm löschen"
                    >
                      <X className="size-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </CardContent>
      </Card>

      {showPriceAlertModal && (
        <PriceAlertModal
          reviewId={reviewId}
          currentPrice={currentPrice}
          currency={currency}
          onClose={() => setShowPriceAlertModal(false)}
        />
      )}
    </>
  );
}
