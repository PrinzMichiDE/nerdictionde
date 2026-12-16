import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { requireAdminAuth } from "@/lib/auth";

/**
 * GET /api/reviews/[id]/versions
 * Fetches version history for a review
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const versions = await prisma.reviewVersion.findMany({
      where: { reviewId: id },
      orderBy: { version: "desc" },
      take: 50,
    });
    return NextResponse.json(versions);
  } catch (error) {
    console.error("GET /api/reviews/[id]/versions error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch versions" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/reviews/[id]/versions
 * Creates a new version snapshot (called internally when review is updated)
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
    
    // Verify review exists
    const review = await prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }

    // Get current max version
    const maxVersion = await prisma.reviewVersion.findFirst({
      where: { reviewId: id },
      orderBy: { version: "desc" },
      select: { version: true },
    });

    const nextVersion = (maxVersion?.version ?? 0) + 1;

    // Get current user from auth
    const { getServerSession } = await import("@/lib/session");
    const session = await getServerSession();
    if (!session?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const version = await prisma.reviewVersion.create({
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

    return NextResponse.json(version, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews/[id]/versions error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create version" },
      { status: 500 }
    );
  }
}