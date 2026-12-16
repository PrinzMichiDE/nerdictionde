import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { requireAdminAuth } from "@/lib/auth";

const workflowSchema = z.object({
  action: z.enum(["submit_for_review", "approve", "reject", "publish", "unpublish"]),
  comment: z.string().max(5000).optional(),
});

type WorkflowAction = z.infer<typeof workflowSchema>["action"];

const TRANSITIONS: Record<WorkflowAction, { from: string; to: string }[]> = {
  submit_for_review: [{ from: "draft", to: "in_review" }],
  approve: [{ from: "in_review", to: "approved" }],
  reject: [
    { from: "in_review", to: "draft" },
    { from: "approved", to: "in_review" },
  ],
  publish: [{ from: "approved", to: "published" }],
  unpublish: [{ from: "published", to: "draft" }],
};

/**
 * POST /api/reviews/[id]/workflow
 * Handles editorial workflow transitions
 * 
 * Valid transitions:
 * - draft -> in_review (submit_for_review)
 * - in_review -> approved (approve)
 * - in_review -> draft (reject)
 * - approved -> published (publish)
 * - approved -> in_review (reject - send back for revisions)
 * - published -> draft (unpublish)
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const { id } = await params;
    const body = await req.json();
    
    const parsed = workflowSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validierungsfehler", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    // Verify review exists
    const review = await prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }

    const { action, comment } = parsed.data;
    
    // Find valid transition
    const transitions = TRANSITIONS[action];
    const transition = transitions.find((t) => t.from === review.status);
    
    if (!transition) {
      return NextResponse.json(
        { error: `Ungültiger Status-Übergang: ${review.status} -> ${action}` },
        { status: 400 }
      );
    }

    const newStatus = transition.to;

    // Get current user from auth
    const { getServerSession } = await import("@/lib/session");
    const session = await getServerSession();
    if (!session?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Create version snapshot before status change
    const maxVersion = await prisma.reviewVersion.findFirst({
      where: { reviewId: id },
      orderBy: { version: "desc" },
      select: { version: true },
    });

    const nextVersion = (maxVersion?.version ?? 0) + 1;

    await prisma.$transaction(async (tx) => {
      // Create version snapshot
      await tx.reviewVersion.create({
        data: {
          reviewId: id,
          version: nextVersion,
          title: review.title,
          content: review.content,
          contentEn: review.content_en,
          score: review.score,
          pros: review.pros,
          prosEn: review.pros_en,
          cons: review.cons,
          consEn: review.cons_en,
          specs: review.specs ?? undefined,
          metadata: review.metadata ?? undefined,
          status: review.status,
          createdBy: session.userId,
        },
      });

      // Update review status
      await tx.review.update({
        where: { id },
        data: { status: newStatus },
      });

      // Add editorial comment if provided
      if (comment && comment.trim()) {
        await tx.reviewEditorialComment.create({
          data: {
            reviewId: id,
            userId: session.userId,
            content: `[Status: ${review.status} → ${newStatus}] ${comment.trim()}`,
          },
        });
      }
    });

    // If publishing, trigger category notifications
    if (action === "publish" && newStatus === "published") {
      try {
        const { createCategoryNotifications } = await import("@/lib/category-subscriptions");
        const { mapReviewCategoryToEnum } = await import("@/lib/category-mapping");
        
        const thumbnailUrl = review.images && review.images.length > 0 ? review.images[0] : undefined;
        const categoryEnum = mapReviewCategoryToEnum(review.category);
        
        if (categoryEnum) {
          await createCategoryNotifications(
            review.id,
            review.title,
            review.slug,
            categoryEnum,
            thumbnailUrl
          );
        }
      } catch (notificationError) {
        console.warn("Failed to create category notifications:", notificationError);
        // Don't fail the workflow for notification errors
      }
    }

    return NextResponse.json({ success: true, newStatus });
  } catch (error) {
    console.error("POST /api/reviews/[id]/workflow error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Workflow transition failed" },
      { status: 500 }
    );
  }
}