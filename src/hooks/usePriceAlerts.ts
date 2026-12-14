"use client";

import { useState, useCallback } from "react";
import { useOptimisticMutation } from "./useOptimisticMutation";
import { toast } from "@/hooks/use-toast";

export interface PriceAlert {
  id: string;
  reviewId: string;
  targetPrice: number;
  email: string | null;
  notified: boolean;
  createdAt: string;
}

export function usePriceAlerts(reviewId: string) {
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAlerts = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/reviews/${reviewId}/price-alerts`, {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setAlerts(data);
      }
    } catch (error) {
      console.error("Failed to fetch price alerts:", error);
    } finally {
      setIsLoading(false);
    }
  }, [reviewId]);

  const createAlert = useOptimisticMutation<PriceAlert, Error, { targetPrice: number; email?: string }>({
    mutationFn: async ({ targetPrice, email }) => {
      const res = await fetch(`/api/reviews/${reviewId}/price-alerts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ targetPrice, email }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Fehler beim Erstellen");
      }
      return res.json();
    },
    onMutate: async ({ targetPrice }) => {
      // Optimistic update not needed for create (we refetch)
      return {};
    },
    onSuccess: () => {
      toast({ title: "Preisalarm erstellt", description: "Du wirst benachrichtigt, wenn der Preis fällt." });
      fetchAlerts();
    },
    onError: (error) => {
      toast({ variant: "destructive", title: "Fehler", description: error.message });
    },
  });

  const deleteAlert = useOptimisticMutation<void, Error, string, { previousAlerts: PriceAlert[] }>({
    mutationFn: async (alertId) => {
      const res = await fetch(`/api/reviews/${reviewId}/price-alerts/${alertId}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Fehler beim Löschen");
      }
    },
    onMutate: async (alertId) => {
      await Promise.resolve();
      const previousAlerts = [...alerts];
      setAlerts((prev) => prev.filter((a) => a.id !== alertId));
      return { previousAlerts };
    },
    onError: (_err, _id, context) => {
      if (context?.previousAlerts) {
        setAlerts(context.previousAlerts);
      }
      toast({ variant: "destructive", title: "Fehler", description: "Konnte Preisalarm nicht löschen" });
    },
    onSuccess: () => {
      toast({ title: "Preisalarm gelöscht" });
    },
  });

  return {
    alerts,
    isLoading,
    fetchAlerts,
    createAlert: createAlert.mutate,
    isCreating: createAlert.isPending,
    deleteAlert: deleteAlert.mutate,
    isDeleting: deleteAlert.isPending,
  };
}