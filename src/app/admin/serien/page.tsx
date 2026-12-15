import { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURE_REVIEW_SERIES } from "@/lib/feature-flags";
import { AdminSeriesPageClient } from "./AdminSeriesPageClient";

export const metadata: Metadata = {
  title: "Serien verwalten | Admin | Nerdiction",
};

export const dynamic = "force-dynamic";

export default function AdminSeriesPage() {
  if (process.env.FEATURE_REVIEW_SERIES !== "true") {
    notFound();
  }

  return <AdminSeriesPageClient />;
}