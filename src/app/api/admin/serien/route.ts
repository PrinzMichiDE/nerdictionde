import { NextRequest, NextResponse } from "next/server";
import { createSeries, getSeriesForAdmin, updateSeries, deleteSeries } from "@/lib/review-series";
import { requireAdminAuth } from "@/lib/auth";
import { createSeriesSchema, updateSeriesSchema, seriesParamsSchema } from "@/lib/review-series-schema";

/**
 * POST /api/admin/serien
 * Admin: Neue Serie anlegen
 */

export async function POST(request: NextRequest) {
  const authError = requireAdminAuth(request);
  if (authError) return authError;

  if (process.env.FEATURE_REVIEW_SERIES !== "true") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const parsed = createSeriesSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validierungsfehler", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const series = await createSeries(parsed.data);
    return NextResponse.json({ series }, { status: 201 });
  } catch (error) {
    console.error("[ADMIN API] POST /api/admin/serien error:", error);
    return NextResponse.json({ error: "Interner Serverfehler" }, { status: 500 });
  }
}

/**
 * GET /api/admin/serien
 * Admin: Alle Serien auflisten (für Admin-UI)
 */

import { getSeriesListForAdmin } from "@/lib/review-series";

export async function GET(request: NextRequest) {
  const authError = requireAdminAuth(request);
  if (authError) return authError;

  if (process.env.FEATURE_REVIEW_SERIES !== "true") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const query = {
      cursor: searchParams.get("cursor") || undefined,
      limit: parseInt(searchParams.get("limit") || "20", 10),
      q: searchParams.get("q") || undefined,
      sort: (searchParams.get("sort") as "title" | "createdAt" | "partCount" | "followersCount") || "createdAt",
      order: (searchParams.get("order") as "asc" | "desc") || "desc",
      type: (searchParams.get("type") as "ADMIN" | "USER" | undefined) || undefined,
      visibility: (searchParams.get("visibility") as "PUBLIC" | "PRIVATE" | undefined) || undefined,
      ownerId: searchParams.get("ownerId") || undefined,
    };

    const result = await getSeriesListForAdmin(query);
    return NextResponse.json(result);
  } catch (error) {
    console.error("[ADMIN API] GET /api/admin/serien error:", error);
    return NextResponse.json({ error: "Interner Serverfehler" }, { status: 500 });
  }
}