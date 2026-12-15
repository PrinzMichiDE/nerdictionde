"use client";

import { Suspense, lazy } from "react";
import { Review } from "@/types/review";

const ReviewEditor = lazy(() => import("@/app/admin/components/ReviewEditor").then((mod) => ({ default: mod.ReviewEditor })));

interface EditReviewPageClientProps {
  review: Review;
}

export function EditReviewPageClient({ review }: EditReviewPageClientProps) {
  return (
    <Suspense fallback={<div className="flex h-64 items-center justify-center"><div className="animate-spin motion-reduce:animate-none rounded-full h-8 w-8 border-b-2 border-primary" /></div>}>
      <ReviewEditor review={review} />
    </Suspense>
  );
}