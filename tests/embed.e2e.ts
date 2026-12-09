import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

const BASE_URL = process.env.APP_URL ?? 'http://localhost:3000';

test.describe('Review Embed Feature', () => {
  test('embed script is served correctly', async () => {
    const response = await fetch(`${BASE_URL}/embed.js`);
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/javascript');
    const text = await response.text();
    expect(text).toContain('Nerdiction Embed Script');
    expect(text).toContain('class EmbedWidget');
  });

  test('review embed API returns data for published review', async () => {
    const reviewsResponse = await fetch(`${BASE_URL}/api/reviews?limit=1&status=published`);
    expect(reviewsResponse.status).toBe(200);
    const reviewsData = await reviewsResponse.json();

    if (reviewsData.reviews && reviewsData.reviews.length > 0) {
      const slug = reviewsData.reviews[0].slug;
      const embedResponse = await fetch(`${BASE_URL}/api/embed/review/${slug}`);
      expect(embedResponse.status).toBe(200);
      const embedData = await embedResponse.json();
      expect(embedData.data).toBeDefined();
      expect(embedData.data.type).toBe('review');
      expect(embedData.data.slug).toBe(slug);
      expect(embedData.data.title).toBeDefined();
      expect(embedData.data.score).toBeDefined();
    }
  });

  test('collection embed API returns data for public collection', async () => {
    const collectionsResponse = await fetch(`${BASE_URL}/api/collections?limit=1`);
    expect(collectionsResponse.status).toBe(200);
    const collectionsData = await collectionsResponse.json();

    if (collectionsData.collections && collectionsData.collections.length > 0) {
      const slug = collectionsData.collections[0].slug;
      const embedResponse = await fetch(`${BASE_URL}/api/embed/collection/${slug}`);
      expect(embedResponse.status).toBe(200);
      const embedData = await embedResponse.json();
      expect(embedData.data).toBeDefined();
      expect(embedData.data.type).toBe('collection');
      expect(embedData.data.slug).toBe(slug);
      expect(embedData.data.title).toBeDefined();
      expect(embedData.data.itemCount).toBeDefined();
    }
  });

  test('series embed API returns data for public series', async () => {
    const seriesResponse = await fetch(`${BASE_URL}/api/serien?limit=1`);
    expect(seriesResponse.status).toBe(200);
    const seriesData = await seriesResponse.json();

    if (seriesData.series && seriesData.series.length > 0) {
      const slug = seriesData.series[0].slug;
      const embedResponse = await fetch(`${BASE_URL}/api/embed/series/${slug}`);
      expect(embedResponse.status).toBe(200);
      const embedData = await embedResponse.json();
      expect(embedData.data).toBeDefined();
      expect(embedData.data.type).toBe('series');
      expect(embedData.data.slug).toBe(slug);
      expect(embedData.data.title).toBeDefined();
      expect(embedData.data.partCount).toBeDefined();
    }
  });
});

test.describe('Embed Modal on Detail Pages', () => {
  test('review detail page has embed button', async ({ app, browser }) => {
    const reviewsResponse = await fetch(`${BASE_URL}/api/reviews?limit=1&status=published`);
    const reviewsData = await reviewsResponse.json();

    if (reviewsData.reviews && reviewsData.reviews.length > 0) {
      const slug = reviewsData.reviews[0].slug;
      await app.open(`/reviews/${slug}`);

      const embedButton = browser.locator('button:has-text("Einbetten")');
      await expect(embedButton).toBeVisible();
    }
  });

  test('series detail page has embed button', async ({ app, browser }) => {
    const seriesResponse = await fetch(`${BASE_URL}/api/serien?limit=1`);
    const seriesData = await seriesResponse.json();

    if (seriesData.series && seriesData.series.length > 0) {
      const slug = seriesData.series[0].slug;
      await app.open(`/serien/${slug}`);

      const embedButton = browser.locator('button:has-text("Einbetten")');
      await expect(embedButton).toBeVisible();
    }
  });

  test('collection detail page has embed button', async ({ app, browser }) => {
    const collectionsResponse = await fetch(`${BASE_URL}/api/collections?limit=1`);
    const collectionsData = await collectionsResponse.json();

    if (collectionsData.collections && collectionsData.collections.length > 0) {
      const slug = collectionsData.collections[0].slug;
      await app.open(`/listen/${slug}`);

      const embedButton = browser.locator('button:has-text("Einbetten")');
      await expect(embedButton).toBeVisible();
    }
  });
});
