import { test } from '@e2e-dev/web';
import { expect } from 'e2e';
import axeCore from 'axe-core';

const BASE_URL = process.env.APP_URL ?? 'http://localhost:3000';

const pagesToTest = [
  { path: '/', name: 'Homepage' },
  { path: '/reviews', name: 'Reviews Übersicht' },
  { path: '/serien', name: 'Serien Übersicht' },
  { path: '/suche', name: 'Suche' },
  { path: '/reviews/vergleichen', name: 'Review Vergleich' },
];

for (const page of pagesToTest) {
  test.describe(`Accessibility: ${page.name} (${page.path})`, () => {
    test('should have no critical accessibility violations', async ({ app, browser }) => {
      await app.open(page.path);
      
      // Wait for page to be fully loaded
      await browser.waitForLoadState('networkidle');
      
      // Inject axe-core
      await browser.addScriptTag({ 
        content: `(${axeCore.source})` 
      });
      
      // Run axe accessibility check
      const results = await browser.evaluate(async () => {
        // @ts-expect-error - axeCore is injected globally
        return await axe.run(document, {
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
          },
        });
      });
      
      // Filter for critical violations
      const criticalViolations = results.violations.filter(v => v.impact === 'critical');
      const seriousViolations = results.violations.filter(v => v.impact === 'serious');
      
      // Log all violations for debugging
      if (results.violations.length > 0) {
        console.log(`Accessibility violations on ${page.name}:`);
        results.violations.forEach(v => {
          console.log(`  [${v.impact}] ${v.id}: ${v.description}`);
          v.nodes.forEach(node => {
            console.log(`    -> ${node.html}`);
          });
        });
      }
      
      // Fail on critical violations
      expect(criticalViolations.length).toBe(0);
      
      // Fail on serious violations (optional - can be relaxed)
      // expect(seriousViolations.length).toBe(0);
    });
  });
}
