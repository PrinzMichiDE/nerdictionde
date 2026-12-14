import { NextRequest, NextResponse } from "next/server";
import { requireTwitchAuth, verifySession } from "@/lib/auth-twitch";
import prisma from "@/lib/prisma";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; alertId: string }> }
) {
  try {
    const { id: reviewId, alertId } = await params;

    const auth = await requireTwitchAuth(req);
    if (auth instanceof NextResponse) return auth;

    const alert = await prisma.priceAlert.findUnique({
      where: { id: alertId },
      select: { id: true, reviewId: true, userId: true },
    });

    if (!alert) {
      return NextResponse.json({ error: "Preisalarm nicht gefunden" }, { status: 404 });
    }

    if (alert.reviewId !== reviewId) {
      return NextResponse.json({ error: "Preisalarm gehört nicht zu diesem Review" }, { status: 400 });
    }

    if (alert.userId !== auth.userId) {
      return NextResponse.json({ error: "Nicht autorisiert" }, { status: 403 });
    }

    await prisma.priceAlert.delete({
      where: { id: alertId },
    });

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unbekannter Fehler" },
      { status: 500 }
    );
  }
}