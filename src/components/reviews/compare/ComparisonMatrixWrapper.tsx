"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";

const ComparisonMatrix = dynamic(
  () => import("@/components/tools/comparison-matrix").then((mod) => mod.ComparisonMatrix),
  { loading: () => <div className="h-96 w-full animate-pulse bg-muted rounded-lg" /> }
);

interface ComparisonProduct {
  id: string;
  name: string;
  manufacturer?: string;
  model?: string;
  price?: number;
  currency?: string;
  score?: number;
  specs?: Record<string, string | number | boolean | undefined>;
  images?: string[];
  affiliateLink?: string;
}

interface ComparisonMatrixWrapperProps {
  products: ComparisonProduct[];
}

export function ComparisonMatrixWrapper({ products }: ComparisonMatrixWrapperProps) {
  return (
    <Suspense fallback={<div className="h-96 w-full animate-pulse bg-muted rounded-lg" />}>
      <ComparisonMatrix products={products} />
    </Suspense>
  );
}