export async function generateReviewImages(): Promise<string[]> {
  return [];
}
import type { TavilySearchResponse } from "@/lib/tavily";

export interface ImageGenerationOptions {
  productName: string;
  productType?: string;
  manufacturer?: string;
  style?: string;
  aspectRatio?: string;
  count?: number;
  tavilySearchResults?: TavilySearchResponse;
}
