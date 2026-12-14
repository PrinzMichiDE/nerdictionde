"use client";

import { useEffect, useState } from "react";
import { getConsentStatus } from "./CookieConsent";

/**
 * Vercel Speed Insights - lightweight RUM/CWV monitoring
 * Only loads after cookie consent is granted
 * Docs: https://vercel.com/docs/speed-insights
 * Works on any hosting platform, not just Vercel
 */
export function SpeedInsights() {
  const [shouldLoad] = useState(() => getConsentStatus() === "granted");

  if (!shouldLoad) {
    return null;
  }

  // Dynamically import and initialize Speed Insights only after consent
  useEffect(() => {
    import("@vercel/speed-insights/next").then(({ SpeedInsights }) => {
      // The component will be mounted by the import side-effect
      // We don't need to render anything, the import initializes the tracking
    });
  }, []);

  return null;
}