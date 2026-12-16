import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { requireAdminAuth } from "@/lib/auth";

/**
 * GET /api/reviews/[id]/video-chapters
 * Fetches all video chapters for a review
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const chapters = await prisma.videoChapter.findMany({
      where: { reviewId: id },
      orderBy: { timestamp: "asc" },
    });
    return NextResponse.json(chapters);
  } catch (error) {
    console.error("GET /api/reviews/[id]/video-chapters error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch chapters" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/reviews/[id]/video-chapters
 * Creates a new video chapter
 */
const createChapterSchema = z.object({
  videoId: z.string().min(1),
  title: z.string().min(1).max(200),
  timestamp: z.number().int().min(0),
  description: z.string().max(1000).optional().nullable(),
});

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // Admin auth check
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const { id } = await params;
    const body = await req.json();
    
    const parsed = createChapterSchema.safeParse(body);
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

    const chapter = await prisma.videoChapter.create({
      data: {
        reviewId: id,
        videoId: parsed.data.videoId,
        title: parsed.data.title,
        timestamp: parsed.data.timestamp,
        description: parsed.data.description ?? null,
      },
    });

    return NextResponse.json(chapter, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews/[id]/video-chapters error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create chapter" },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/reviews/[id]/video-chapters
 * Updates a video chapter (by chapterId in body)
 */
const updateChapterSchema = z.object({
  chapterId: z.string().min(1),
  videoId: z.string().min(1).optional(),
  title: z.string().min(1).max(200).optional(),
  timestamp: z.number().int().min(0).optional(),
  description: z.string().max(1000).optional().nullable(),
});

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const { id } = await params;
    const body = await req.json();
    
    const parsed = updateChapterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validierungsfehler", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { chapterId, ...data } = parsed.data;

    // Verify chapter belongs to this review
    const existingChapter = await prisma.videoChapter.findFirst({
      where: { id: chapterId, reviewId: id },
      select: { id: true },
    });

    if (!existingChapter) {
      return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
    }

    const chapter = await prisma.videoChapter.update({
      where: { id: chapterId },
      data: {
        ...data,
        description: data.description ?? undefined,
      },
    });

    return NextResponse.json(chapter);
  } catch (error) {
    console.error("PUT /api/reviews/[id]/video-chapters error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update chapter" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/reviews/[id]/video-chapters
 * Deletes a video chapter (by chapterId in query param)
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
    const chapterId = searchParams.get("chapterId");

    if (!chapterId) {
      return NextResponse.json({ error: "chapterId query parameter required" }, { status: 400 });
    }

    // Verify chapter belongs to this review
    const existingChapter = await prisma.videoChapter.findFirst({
      where: { id: chapterId, reviewId: id },
      select: { id: true },
    });

    if (!existingChapter) {
      return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
    }

    await prisma.videoChapter.delete({
      where: { id: chapterId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/reviews/[id]/video-chapters error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete chapter" },
      { status: 500 }
    );
  }
}