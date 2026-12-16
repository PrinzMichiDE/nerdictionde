import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { requireAdminAuth } from "@/lib/auth";

const createCommentSchema = z.object({
  content: z.string().min(1).max(5000),
});

const updateCommentSchema = z.object({
  content: z.string().min(1).max(5000).optional(),
  resolved: z.boolean().optional(),
});

/**
 * GET /api/reviews/[id]/editorial-comments
 * Fetches all editorial comments for a review
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const comments = await prisma.reviewEditorialComment.findMany({
      where: { reviewId: id },
      include: {
        user: {
          select: { id: true, username: true, displayName: true, profileImageUrl: true },
        },
      },
      orderBy: { createdAt: "asc" },
    });
    return NextResponse.json(comments);
  } catch (error) {
    console.error("GET /api/reviews/[id]/editorial-comments error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch editorial comments" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/reviews/[id]/editorial-comments
 * Creates a new editorial comment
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
    
    const parsed = createCommentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validierungsfehler", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    // Verify review exists
    const review = await prisma.review.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!review) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }

    // Get current user from auth
    const { getServerSession } = await import("@/lib/session");
    const session = await getServerSession();
    if (!session?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const comment = await prisma.reviewEditorialComment.create({
      data: {
        reviewId: id,
        userId: session.userId,
        content: parsed.data.content,
      },
      include: {
        user: {
          select: { id: true, username: true, displayName: true, profileImageUrl: true },
        },
      },
    });

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews/[id]/editorial-comments error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create editorial comment" },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/reviews/[id]/editorial-comments
 * Updates an editorial comment (commentId in body)
 */
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const { id } = await params;
    const body = await req.json();
    
    const parsed = updateCommentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validierungsfehler", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { commentId, ...data } = body;
    if (!commentId) {
      return NextResponse.json({ error: "commentId required" }, { status: 400 });
    }

    // Verify comment belongs to this review
    const existingComment = await prisma.reviewEditorialComment.findFirst({
      where: { id: commentId, reviewId: id },
      select: { id: true },
    });

    if (!existingComment) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 });
    }

    const comment = await prisma.reviewEditorialComment.update({
      where: { id: commentId },
      data: {
        ...data,
        content: data.content ?? undefined,
        resolved: data.resolved ?? undefined,
      },
      include: {
        user: {
          select: { id: true, username: true, displayName: true, profileImageUrl: true },
        },
      },
    });

    return NextResponse.json(comment);
  } catch (error) {
    console.error("PUT /api/reviews/[id]/editorial-comments error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update editorial comment" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/reviews/[id]/editorial-comments
 * Deletes an editorial comment (commentId in query param)
 */
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const { id } = await params;
    const { searchParams } = new URL(req.url);
    const commentId = searchParams.get("commentId");

    if (!commentId) {
      return NextResponse.json({ error: "commentId query parameter required" }, { status: 400 });
    }

    // Verify comment belongs to this review
    const existingComment = await prisma.reviewEditorialComment.findFirst({
      where: { id: commentId, reviewId: id },
      select: { id: true },
    });

    if (!existingComment) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 });
    }

    await prisma.reviewEditorialComment.delete({
      where: { id: commentId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/reviews/[id]/editorial-comments error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete editorial comment" },
      { status: 500 }
    );
  }
}