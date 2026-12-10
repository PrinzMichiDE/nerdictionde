/**
 * Hardware Compatibility Badge Component
 * Displays compatibility status and FPS estimates on hardware review detail pages
 */

'use client';

import { useState } from 'react';
import { CompatibilityResult, CompatibilityStatus, FpsEstimate } from '@/types/hardware';
import { getBadgeColorClass } from '@/lib/hardware-compatibility';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Link from 'next/link';
import { ExternalLink, Info, AlertTriangle, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HardwareCompatibilityBadgeProps {
  data: CompatibilityResult | null;
  isLoading?: boolean;
  reviewSlug?: string;
}

const statusLabels: Record<CompatibilityStatus, string> = {
  COMPATIBLE: 'Kompatibel',
  BOTTLENECK_WARNING: 'Flaschenhals möglich',
  INCOMPATIBLE: 'Nicht kompatibel',
  NO_DATA: 'Keine Daten',
  PROFILE_INCOMPLETE: 'Profil unvollständig',
  NOT_HARDWARE_REVIEW: 'Kein Hardware-Review',
};

const statusDescriptions: Record<CompatibilityStatus, string> = {
  COMPATIBLE: 'Deine Hardware erfüllt die Anforderungen dieses Reviews.',
  BOTTLENECK_WARNING: 'Ein Komponenten-Flaschenhals könnte die Leistung limitieren.',
  INCOMPATIBLE: 'Deine Hardware entspricht nicht den Mindestanforderungen.',
  NO_DATA: 'Dieser Review hat keine Mindestanforderungen hinterlegt.',
  PROFILE_INCOMPLETE: 'Vervollständige dein Hardware-Profil in den Einstellungen.',
  NOT_HARDWARE_REVIEW: 'Kompatibilitäts-Checks sind nur für Hardware-Reviews verfügbar.',
};

function StatusIcon({ status, className }: { status: CompatibilityStatus; className?: string }) {
  const classes = cn('shrink-0', className);
  switch (status) {
    case 'COMPATIBLE':
      return <CheckCircle className={classes} aria-hidden="true" />;
    case 'BOTTLENECK_WARNING':
      return <AlertTriangle className={classes} aria-hidden="true" />;
    case 'INCOMPATIBLE':
      return <XCircle className={classes} aria-hidden="true" />;
    default:
      return <Info className={classes} aria-hidden="true" />;
  }
}

export function HardwareCompatibilityBadge({ data, isLoading, reviewSlug }: HardwareCompatibilityBadgeProps) {
  const [showFpsDetails, setShowFpsDetails] = useState(false);

  if (isLoading) {
    return (
      <HardwareCompatibilitySkeleton />
    );
  }

  if (!data) {
    return null;
  }

  const { status, badgeLabel, badgeDetails, fpsEstimates, limitingComponent, recommendation } = data;

  // Don't show badge for non-hardware reviews
  if (status === 'NOT_HARDWARE_REVIEW') {
    return null;
  }

  const badgeColor = getBadgeColorClass(status);

  return (
    <TooltipProvider>
      <div className="w-full">
        {/* Main Badge */}
        <div className={cn('flex items-center gap-3 p-4 rounded-xl border transition-all', badgeColor)}>
          <StatusIcon status={status} className="size-6" />
          <div className="flex-1 min-w-0">
            <div className="font-semibold truncate">{badgeLabel}</div>
            <div className="text-sm text-muted-foreground truncate">{badgeDetails}</div>
          </div>
          
          {/* Tooltip with full details */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 p-0" aria-label="Details anzeigen">
                <Info className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" align="start" className="max-w-xs">
              <div className="space-y-2">
                <p className="font-medium">{statusLabels[status]}</p>
                <p className="text-sm text-muted-foreground">{statusDescriptions[status]}</p>
                {badgeDetails !== statusDescriptions[status] && (
                  <p className="text-sm">{badgeDetails}</p>
                )}
                {limitingComponent && (
                  <p className="text-sm text-warning dark:text-warning flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Limitierende Komponente: {limitingComponent.toUpperCase()}
                  </p>
                )}
                {recommendation && (
                  <p className="text-sm text-info dark:text-info flex items-center gap-1">
                    <Info className="h-3 w-3" />
                    {recommendation}
                  </p>
                )}
              </div>
            </TooltipContent>
          </Tooltip>

          {/* FPS Toggle Button */}
          {fpsEstimates.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFpsDetails(!showFpsDetails)}
              className="gap-1 whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              FPS-Schätzungen {showFpsDetails ? 'ausblenden' : 'anzeigen'}
            </Button>
          )}

          {/* Profile CTA for incomplete profile */}
          {status === 'PROFILE_INCOMPLETE' && reviewSlug && (
            <Link href="/einstellungen/hardware" className="ml-auto">
              <Button size="sm" variant="default">
                Profil vervollständigen
              </Button>
            </Link>
          )}
        </div>

        {/* FPS Estimates Expandable Section */}
        {showFpsDetails && fpsEstimates.length > 0 && (
          <div className="mt-4 animate-in slide-in-from-top-2 fade-in duration-200">
            <Card className="border-warning/30 bg-warning/10 dark:border-warning/20 dark:bg-warning/10">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-5 w-5 text-warning dark:text-warning" />
                  <span className="font-medium text-warning-foreground dark:text-warning-foreground">
                    Geschätzte FPS (basierend auf Review-Benchmarks × dein Profil)
                  </span>
                </div>
                <p className="text-xs text-warning-foreground/80 dark:text-warning-foreground/80 mb-4">
                  Schätzung! Reale Werte hängen von Spiel, Settings, Treibern, Kühlung und weiteren Faktoren ab.
                  CPU-Flaschenhals-Faktor und RAM-Geschwindigkeit wurden berücksichtigt.
                </p>
                <ScrollArea className="rounded-border -mx-4 px-4">
                  <table className="w-full text-sm" role="table">
                    <thead>
                      <tr className="border-b border-warning/30 dark:border-warning/20">
                        <th className="text-left py-2 px-3 font-medium">Auflösung</th>
                        <th className="text-left py-2 px-3 font-medium">Preset</th>
                        <th className="text-right py-2 px-3 font-medium">Min FPS</th>
                        <th className="text-right py-2 px-3 font-medium">Avg FPS</th>
                        <th className="text-right py-2 px-3 font-medium">Max FPS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fpsEstimates.map((est: FpsEstimate, idx: number) => (
                        <tr key={`${est.resolution}-${est.preset}-${idx}`} className={idx % 2 === 0 ? 'bg-warning/5 dark:bg-warning/5' : ''}>
                          <td className="py-2 px-3 font-mono">{est.resolution}</td>
                          <td className="py-2 px-3">{est.preset}</td>
                          <td className="py-2 px-3 text-right font-mono text-destructive dark:text-destructive">{est.min}</td>
                          <td className="py-2 px-3 text-right font-mono font-medium">{est.avg}</td>
                          <td className="py-2 px-3 text-right font-mono text-success dark:text-success">{est.max}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </TooltipProvider>
  );
}

/**
 * Skeleton Loader for Hardware Compatibility Badge
 */
export function HardwareCompatibilitySkeleton() {
  return (
    <div className="w-full animate-pulse space-y-3">
      <div className="flex items-center gap-3 p-4 rounded-xl border bg-muted">
        <div className="h-8 w-8 rounded-full bg-muted-foreground/20" />
        <div className="flex-1 space-y-1">
          <div className="h-4 w-1/4 bg-muted-foreground/20 rounded" />
          <div className="h-3 w-1/2 bg-muted-foreground/20 rounded" />
        </div>
        <div className="h-8 w-20 bg-muted-foreground/20 rounded" />
      </div>
      <div className="h-40 bg-muted rounded-xl border" />
    </div>
  );
}

/**
 * Compact Badge for Review Cards / Lists
 */
export function HardwareCompatibilityCompactBadge({ data }: { data: CompatibilityResult | null }) {
  if (!data || data.status === 'NOT_HARDWARE_REVIEW') return null;

  const badgeColor = getBadgeColorClass(data.status);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge className={cn('gap-1.5 px-2 py-1', badgeColor)} variant="outline">
            <StatusIcon status={data.status} className="size-3.5" />
            <span className="text-xs font-medium">{data.badgeLabel}</span>
          </Badge>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs">
          <p className="font-medium">{data.badgeLabel}</p>
          <p className="text-sm text-muted-foreground">{data.badgeDetails}</p>
          {data.fpsEstimates.length > 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              FPS: {data.fpsEstimates.map(f => `${f.resolution} ${f.preset}: ~${f.avg}`).join(', ')}
            </p>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
