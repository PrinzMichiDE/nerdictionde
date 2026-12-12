-- Aggregated AI crawler requests, one row per day, bot and path.
-- No IP address, cookie or other personal data is stored.
CREATE TABLE "AiCrawlerHit" (
    "id" TEXT NOT NULL,
    "day" DATE NOT NULL,
    "bot" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "hits" INTEGER NOT NULL DEFAULT 1,
    "lastSeen" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AiCrawlerHit_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "AiCrawlerHit_day_bot_path_key" ON "AiCrawlerHit"("day", "bot", "path");
CREATE INDEX "AiCrawlerHit_day_idx" ON "AiCrawlerHit"("day");
