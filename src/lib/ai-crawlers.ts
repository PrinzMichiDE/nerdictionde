/**
 * Known AI crawlers and fetchers, matched against the self-declared user agent.
 *
 * A user agent can be spoofed, and some operators do not announce an AI
 * request at all: Bingbot also feeds Copilot, Googlebot also feeds Gemini.
 * Those generic search agents are deliberately not listed, because counting
 * them as AI traffic would invent numbers.
 */

export type CrawlerPurpose = "training" | "search" | "user";

export interface AiCrawler {
  /** Stable id stored in the database. */
  id: string;
  /** Display name of the crawler token. */
  name: string;
  operator: string;
  purpose: CrawlerPurpose;
  /** Lowercase substring of the user agent. */
  token: string;
}

const CRAWLERS: AiCrawler[] = [
  { id: "gptbot", name: "GPTBot", operator: "OpenAI", purpose: "training", token: "gptbot" },
  { id: "oai-searchbot", name: "OAI-SearchBot", operator: "OpenAI", purpose: "search", token: "oai-searchbot" },
  { id: "chatgpt-user", name: "ChatGPT-User", operator: "OpenAI", purpose: "user", token: "chatgpt-user" },
  { id: "claudebot", name: "ClaudeBot", operator: "Anthropic", purpose: "training", token: "claudebot" },
  { id: "claude-searchbot", name: "Claude-SearchBot", operator: "Anthropic", purpose: "search", token: "claude-searchbot" },
  { id: "claude-user", name: "Claude-User", operator: "Anthropic", purpose: "user", token: "claude-user" },
  { id: "perplexitybot", name: "PerplexityBot", operator: "Perplexity", purpose: "search", token: "perplexitybot" },
  { id: "perplexity-user", name: "Perplexity-User", operator: "Perplexity", purpose: "user", token: "perplexity-user" },
  { id: "meta-externalagent", name: "meta-externalagent", operator: "Meta", purpose: "training", token: "meta-externalagent" },
  { id: "facebookbot", name: "FacebookBot", operator: "Meta", purpose: "training", token: "facebookbot" },
  { id: "bytespider", name: "Bytespider", operator: "ByteDance", purpose: "training", token: "bytespider" },
  { id: "ccbot", name: "CCBot", operator: "Common Crawl", purpose: "training", token: "ccbot" },
  { id: "amazonbot", name: "Amazonbot", operator: "Amazon", purpose: "search", token: "amazonbot" },
  { id: "applebot", name: "Applebot", operator: "Apple", purpose: "search", token: "applebot" },
  { id: "google-cloudvertexbot", name: "Google-CloudVertexBot", operator: "Google", purpose: "training", token: "google-cloudvertexbot" },
  { id: "mistralai-user", name: "MistralAI-User", operator: "Mistral", purpose: "user", token: "mistralai-user" },
  { id: "youbot", name: "YouBot", operator: "You.com", purpose: "search", token: "youbot" },
  { id: "cohere-crawler", name: "cohere-training-data-crawler", operator: "Cohere", purpose: "training", token: "cohere-training-data-crawler" },
  { id: "diffbot", name: "Diffbot", operator: "Diffbot", purpose: "search", token: "diffbot" },
  { id: "timpibot", name: "TimpiBot", operator: "Timpi", purpose: "search", token: "timpibot" },
];

export function detectAiCrawler(userAgent: string | null | undefined): AiCrawler | null {
  if (!userAgent) return null;
  const ua = userAgent.toLowerCase();
  return CRAWLERS.find((crawler) => ua.includes(crawler.token)) ?? null;
}

export function getAiCrawler(id: string): AiCrawler | null {
  return CRAWLERS.find((crawler) => crawler.id === id) ?? null;
}

export const CRAWLER_PURPOSE_LABELS: Record<CrawlerPurpose, string> = {
  training: "Training",
  search: "Suche",
  user: "Nutzerabruf",
};
