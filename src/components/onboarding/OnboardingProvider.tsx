"use client";

import { useState, useEffect, useCallback } from "react";
import { OnboardingModal } from "./OnboardingModal";

const ONBOARDING_KEY = "nerdiction-onboarding-complete";

export function OnboardingProvider() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && !hasChecked) {
      const completed = localStorage.getItem(ONBOARDING_KEY) === "true";
      const consent = localStorage.getItem("nerdiction-cookie-consent");
      if (!completed && consent === "granted") {
        const timer = setTimeout(() => setIsOpen(true), 2000);
        return () => clearTimeout(timer);
      }
      setHasChecked(true);
    }
  }, [hasChecked]);

  const close = useCallback(() => {
    setIsOpen(false);
    setHasChecked(true);
  }, []);

  return <OnboardingModal isOpen={isOpen} onClose={close} />;
}