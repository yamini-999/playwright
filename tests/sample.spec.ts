import { test, expect } from '@playwright/test';

test.describe('Sample Playwright Tests', () => {
  test('should visit example.com and check title', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle('Example Domain');
  });

  test('should check page heading', async ({ page }) => {
    await page.goto('https://example.com');
    const heading = page.locator('h1');
    await expect(heading).toContainText('Example Domain');
  });

  test('should verify paragraph text', async ({ page }) => {
    await page.goto('https://example.com');
    const paragraph = page.locator('p');
    await expect(paragraph).toContainText('This domain is for use in examples');
  });

  test('should verify link exists', async ({ page }) => {
    await page.goto('https://example.com');
    const link = page.locator('a');
    await expect(link).toBeVisible();
  });

  test('should take screenshot', async ({ page }) => {
    await page.goto('https://example.com');
    await page.screenshot({ path: 'example.png' });
  });
});
