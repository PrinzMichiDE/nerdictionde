"use client";

import { cn } from "@/lib/utils";
import { TriangleAlert } from "lucide-react";

interface SpoilerWarningProps {
  className?: string;
  message?: string;
}

export function SpoilerWarning({
  className,
  message = "Dieser Abschnitt kann Spoiler enthalten.",
}: SpoilerWarningProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-md border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-warning-foreground dark:text-warning-foreground",
        className
      )}
    >
      <TriangleAlert className="size-4 mt-0.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
