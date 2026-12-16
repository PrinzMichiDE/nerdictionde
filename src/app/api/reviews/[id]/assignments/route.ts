import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { requireAdminAuth } from "@/lib/auth";

const assignSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(["author", "editor", "reviewer"]),
});

/**
 * GET /api/reviews/[id]/assignments
 * Fetches all assignments for a review
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const assignments = await prisma.reviewAssignment.findMany({
      where: { reviewId: id },
      include: {
        user: {
          select: { id: true, username: true, displayName: true, profileImageUrl: true },
        },
      },
      orderBy: { assignedAt: "asc" },
    });
    return NextResponse.json(assignments);
  } catch (error) {
    console.error("GET /api/reviews/[id]/assignments error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch assignments" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/reviews/[id]/assignments
 * Assigns a user to a review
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
    
    const parsed = assignSchema.safeParse(body);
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

    // Verify user exists
    const user = await prisma.twitchUser.findUnique({
      where: { id: parsed.data.userId },
      select: { id: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const assignment = await prisma.reviewAssignment.upsert({
      where: {
        reviewId_userId_role: {
          reviewId: id,
          userId: parsed.data.userId,
          role: parsed.data.role,
        },
      },
      create: {
        reviewId: id,
        userId: parsed.data.userId,
        role: parsed.data.role,
      },
      update: {},
      include: {
        user: {
          select: { id: true, username: true, displayName: true, profileImageUrl: true },
        },
      },
    });

    return NextResponse.json(assignment, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews/[id]/assignments error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create assignment" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/reviews/[id]/assignments
 * Removes an assignment (userId and role in query params)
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
    const userId = searchParams.get("userId");
    const role = searchParams.get("role");

    if (!userId || !role) {
      return NextResponse.json({ error: "userId and role query parameters required" }, { status: 400 });
    }

    await prisma.reviewAssignment.delete({
      where: {
        reviewId_userId_role: {
          reviewId: id,
          userId,
          role,
        },
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/reviews/[id]/assignments error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete assignment" },
      { status: 500 }
    );
  }
}