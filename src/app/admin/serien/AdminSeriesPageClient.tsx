"use client";

import Link from "next/link";
import { Suspense, lazy } from "react";

const SeriesTable = lazy(() => import("@/components/admin/SeriesTable").then((mod) => ({ default: mod.SeriesTable })));

export function AdminSeriesPageClient() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Serien verwalten</h1>
          <p className="mt-1 text-muted-foreground">
            Kuratierte Review-Serien anlegen, bearbeiten und löschen.
          </p>
        </div>
        <Link
          href="/admin/serien/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Neue Serie
        </Link>
      </div>

      <Suspense fallback={<div className="flex h-64 items-center justify-center"><div className="animate-spin motion-reduce:animate-none rounded-full h-8 w-8 border-b-2 border-primary" /></div>}>
        <SeriesTable />
      </Suspense>
    </main>
  );
}