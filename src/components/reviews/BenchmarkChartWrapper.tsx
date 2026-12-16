"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";

const BenchmarkChart = dynamic(
  () => import("@/components/charts/benchmark-chart").then((mod) => mod.BenchmarkChart),
  { loading: () => <div className="h-80 w-full animate-pulse bg-muted rounded-lg" /> }
);

interface BenchmarkChartWrapperProps {
  productName: string;
  benchmarks: Array<{ label: string; value: number; max: number; unit?: string }>;
  categoryAvg?: number;
}

export function BenchmarkChartWrapper({ productName, benchmarks, categoryAvg }: BenchmarkChartWrapperProps) {
  return (
    <Suspense fallback={<div className="h-80 w-full animate-pulse bg-muted rounded-lg" />}>
      <BenchmarkChart productName={productName} benchmarks={benchmarks} categoryAvg={categoryAvg} />
    </Suspense>
  );
}