import { NextRequest, NextResponse } from "next/server";
import { requireTwitchAuth, verifySession } from "@/lib/auth-twitch";
import prisma from "@/lib/prisma";
import { z } from "zod";

const createPriceAlertSchema = z.object({
  targetPrice: z.number().positive("Zielpreis muss positiv sein"),
  email: z.string().email("Ungültige E-Mail-Adresse").optional(),
});

const priceAlertResponseSchema = z.object({
  id: z.string(),
  reviewId: z.string(),
  targetPrice: z.number(),
  email: z.string().nullable(),
  notified: z.boolean(),
  createdAt: z.string(),
});

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: reviewId } = await params;

    // Check if review exists
    const review = await prisma.review.findUnique({
      where: { id: reviewId },
      select: { id: true, title: true, affiliateLink: true },
    });

    if (!review) {
      return NextResponse.json({ error: "Review nicht gefunden" }, { status: 404 });
    }

    // Try to get authenticated user
    const auth = await requireTwitchAuth(req);
    let userId: string | undefined;
    let email: string | undefined;

    if (auth instanceof NextResponse) {
      // Not authenticated, check for email in body
      const body = await req.json();
      const parsed = createPriceAlertSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: "Ungültige Eingabe", details: parsed.error.flatten() },
          { status: 400 }
        );
      }
      email = parsed.data.email;
      if (!email) {
        return NextResponse.json(
          { error: "E-Mail erforderlich für nicht eingeloggte Nutzer" },
          { status: 400 }
        );
      }
    } else {
      userId = auth.userId;
      const body = await req.json();
      const parsed = createPriceAlertSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: "Ungültige Eingabe", details: parsed.error.flatten() },
          { status: 400 }
        );
      }
      // Use user's email if not provided
      if (!parsed.data.email) {
        const user = await prisma.twitchUser.findUnique({
          where: { id: userId },
          select: { email: true },
        });
        email = user?.email ?? undefined;
      } else {
        email = parsed.data.email;
      }
    }

    // Check if alert already exists for this user/review combination
    const existingAlert = await prisma.priceAlert.findFirst({
      where: {
        reviewId,
        ...(userId ? { userId } : { email: email!, userId: null }),
      },
    });

    if (existingAlert) {
      // Update existing alert
      const updated = await prisma.priceAlert.update({
        where: { id: existingAlert.id },
        data: {
          targetPrice: (await req.json()).targetPrice,
          email: email ?? existingAlert.email,
        },
      });
      return NextResponse.json(priceAlertResponseSchema.parse(updated));
    }

    // Create new alert
    const alert = await prisma.priceAlert.create({
      data: {
        reviewId,
        userId,
        targetPrice: (await req.json()).targetPrice,
        email,
      },
    });

    return NextResponse.json(priceAlertResponseSchema.parse(alert), { status: 201 });
  } catch (error: unknown) {
    console.error("[PriceAlerts POST] Error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unbekannter Fehler" },
      { status: 500 }
    );
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: reviewId } = await params;

    const session = await verifySession(req);
    if (!session) {
      return NextResponse.json({ error: "Nicht autorisiert" }, { status: 401 });
    }

    const alerts = await prisma.priceAlert.findMany({
      where: {
        reviewId,
        userId: session.userId,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(alerts.map((a) => priceAlertResponseSchema.parse(a)));
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unbekannter Fehler" },
      { status: 500 }
    );
  }
}