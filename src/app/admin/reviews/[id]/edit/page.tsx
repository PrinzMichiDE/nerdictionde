import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Review } from "@/types/review";
import { EditReviewPageClient } from "./EditReviewPageClient";

export const metadata: Metadata = {
  title: "Review bearbeiten",
};

export default async function EditReviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const prisma = (await import("@/lib/prisma")).default;
  const { id } = await params;
  const review = await prisma.review.findUnique({
    where: { id },
  });

  if (!review) notFound();

  return <EditReviewPageClient review={review as Review} />;
}