import { NextRequest, NextResponse } from "next/server";
import { generateForumThreads, generateForumCommentsForThread, bumpViewCounts } from "@/lib/forum-generation";
import prisma from "@/lib/prisma";
import { isForumAutoGenerationEnabled } from "@/lib/feature-flags";

const CRON_SECRET = process.env.CRON_SECRET;

// Configurable via env vars
const THREADS_PER_CATEGORY = parseInt(process.env.FORUM_THREADS_PER_DAY || "5", 10);
const COMMENTS_PER_LOW_ACTIVITY_THREAD = parseInt(process.env.FORUM_COMMENTS_PER_THREAD || "5", 10);
const LOW_ACTIVITY_THRESHOLD = parseInt(process.env.FORUM_LOW_ACTIVITY_THRESHOLD || "10", 10);
const LOW_ACTIVITY_THREADS_TO_BOOST = parseInt(process.env.FORUM_BOOST_THREADS || "3", 10);

export async function POST(req: NextRequest) {
  if (!isForumAutoGenerationEnabled()) {
    return NextResponse.json({ message: "Forum auto-generation disabled via feature flag" }, { status: 200 });
  }

  if (CRON_SECRET) {
    const authHeader = req.headers.get("authorization");
    if (authHeader !== `Bearer ${CRON_SECRET}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const categories = ["gaming", "movies", "series"];
  const results: Record<string, { created: number; commentsAdded: number; errors: string[] }> = {};

  for (const category of categories) {
    const errors: string[] = [];
    let created = 0;
    let commentsAdded = 0;

    try {
      // Generate new threads
      const gen = await generateForumThreads(category, THREADS_PER_CATEGORY);
      created = gen.created;
      errors.push(...gen.errors);

      // Boost low-activity threads with new comments
      const lowActivityThreads = await prisma.forumThread.findMany({
        where: { category, commentCount: { lt: LOW_ACTIVITY_THRESHOLD } },
        orderBy: { lastActivityAt: "desc" },
        take: LOW_ACTIVITY_THREADS_TO_BOOST,
      });

      for (const thread of lowActivityThreads) {
        try {
          const needed = Math.max(COMMENTS_PER_LOW_ACTIVITY_THREAD, LOW_ACTIVITY_THRESHOLD - thread.commentCount);
          const res = await generateForumCommentsForThread(thread.id, needed);
          commentsAdded += res.created;
        } catch (e) {
          errors.push(`Kommentare für Thread "${thread.title}": ${e instanceof Error ? e.message : String(e)}`);
        }
      }
    } catch (e) {
      errors.push(`Kategorie ${category}: ${e instanceof Error ? e.message : String(e)}`);
    }

    results[category] = { created, commentsAdded, errors };
  }

  const totalCreated = Object.values(results).reduce((sum, r) => sum + r.created, 0);
  const totalComments = Object.values(results).reduce((sum, r) => sum + r.commentsAdded, 0);

  const viewsUpdated = await bumpViewCounts();

  return NextResponse.json({
    message: `${totalCreated} neue Threads, ${totalComments} neue Kommentare, ${viewsUpdated} Views aktualisiert`,
    results,
    config: { THREADS_PER_CATEGORY, COMMENTS_PER_LOW_ACTIVITY_THREAD, LOW_ACTIVITY_THRESHOLD, LOW_ACTIVITY_THREADS_TO_BOOST },
  });
}
