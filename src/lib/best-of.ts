import prisma from "@/lib/prisma";
import type { ReviewCategory as PrismaReviewCategory } from "@prisma/client";

export type ReviewCategory = PrismaReviewCategory;

export interface BestOfFilters {
  category?: ReviewCategory;
  year?: number;
  minScore?: number;
  maxPrice?: number;
  tags?: string[];
  limit?: number;
  sort?: "score" | "recent" | "price" | "popular";
}

export interface BestOfReview {
  id: string;
  slug: string;
  title: string;
  title_en: string | null;
  category: ReviewCategory;
  score: number;
  images: string[] | null;
  createdAt: Date;
  updatedAt: Date;
  releaseDate: Date | null;
  metadata: Record<string, unknown> | null;
  specs: Record<string, unknown> | null;
  amazonAsin: string | null;
  affiliateLink: string | null;
  pros: string[];
  cons: string[];
  tags: Array<{ tag: { name: string } }>;
}

function buildWhere(filters: BestOfFilters) {
  const where: Record<string, unknown> = { status: "published" };

  if (filters.category) where.category = filters.category;
  if (filters.minScore) where.score = { gte: filters.minScore };
  if (filters.year) {
    where.releaseDate = {
      gte: new Date(filters.year, 0, 1),
      lt: new Date(filters.year + 1, 0, 1),
    };
  }
  if (filters.tags && filters.tags.length > 0) {
    where.tags = {
      some: { tag: { name: { in: filters.tags } } },
    };
  }

  return where;
}

function buildOrderBy(sort: BestOfFilters["sort"] = "score") {
  switch (sort) {
    case "recent":
      return { createdAt: "desc" as const };
    case "price":
      // We can't easily sort by price in DB, fallback to score
      return { score: "desc" as const };
    case "popular":
      return { userRatingCount: "desc" as const };
    case "score":
    default:
      return { score: "desc" as const, createdAt: "desc" as const };
  }
}

export async function getBestOfReviews(filters: BestOfFilters = {}): Promise<BestOfReview[]> {
  const where = buildWhere(filters);
  const orderBy = buildOrderBy(filters.sort);
  const limit = filters.limit ?? 20;

  const reviews = await prisma.review.findMany({
    where,
    orderBy,
    take: limit,
    select: {
      id: true,
      slug: true,
      title: true,
      title_en: true,
      category: true,
      score: true,
      images: true,
      createdAt: true,
      updatedAt: true,
      releaseDate: true,
      metadata: true,
      specs: true,
      amazonAsin: true,
      affiliateLink: true,
      pros: true,
      cons: true,
      tags: { include: { tag: true } },
    },
  });

  return reviews as BestOfReview[];
}

export async function getBestOfByCategory(
  category: ReviewCategory,
  options: { year?: number; limit?: number; sort?: BestOfFilters["sort"] } = {}
): Promise<BestOfReview[]> {
  return getBestOfReviews({
    category,
    year: options.year,
    limit: options.limit,
    sort: options.sort,
  });
}

export async function getBestOfAllCategories(
  options: { year?: number; limitPerCategory?: number; sort?: BestOfFilters["sort"] } = {}
): Promise<Partial<Record<ReviewCategory, BestOfReview[]>>> {
  const categories: ReviewCategory[] = ["GAMES", "MOVIES", "SERIES", "HARDWARE"];
  const results = await Promise.all(
    categories.map(async (category) => {
      const reviews = await getBestOfByCategory(category, {
        year: options.year,
        limit: options.limitPerCategory,
        sort: options.sort,
      });
      return [category, reviews] as const;
    })
  );
  return Object.fromEntries(results);
}

export function getCategoryLabel(category: ReviewCategory): string {
  const labels: Record<ReviewCategory, string> = {
    GAMES: "Games",
    MOVIES: "Filme",
    SERIES: "Serien",
    HARDWARE: "Hardware",
  };
  return labels[category];
}

export function getCategoryDescription(category: ReviewCategory): string {
  const descriptions: Record<ReviewCategory, string> = {
    GAMES: "Die besten Spiele des Jahres – von AAA-Blockbustern bis zu Indie-Perlen",
    MOVIES: "Top-Filme für Kino und Streaming – Sci-Fi, Action, Drama, Horror",
    SERIES: "Beste Serien zum Bingen – Drama, Comedy, Mystery, Sci-Fi",
    HARDWARE: "Top-Hardware für Gaming & Arbeit – GPU, CPU, Monitore, Peripherie",
  };
  return descriptions[category];
}

export function getCategoryIcon(category: ReviewCategory): string {
  const icons: Record<ReviewCategory, string> = {
    GAMES: "🎮",
    MOVIES: "🎬",
    SERIES: "📺",
    HARDWARE: "⌨️",
  };
  return icons[category];
}

export const BEST_OF_YEARS = [new Date().getFullYear(), new Date().getFullYear() - 1, new Date().getFullYear() - 2];
export const BEST_OF_SORTS = [
  { value: "score", label: "Höchste Wertung" },
  { value: "recent", label: "Neueste zuerst" },
  { value: "popular", label: "Meist bewertet" },
] as const;