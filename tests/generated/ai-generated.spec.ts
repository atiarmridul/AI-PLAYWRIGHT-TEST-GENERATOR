import { test, expect } from '@playwright/test';

// Shared target URL used by every generated test in this file.
const BASE_URL = 'https://www.singerbd.com/';

test('Verify homepage loads', async ({ page }) => {
  // Navigate to the target homepage.
  await page.goto(BASE_URL);

  // Confirm the browser remains on the expected homepage URL after load.
  await expect(page).toHaveURL(BASE_URL);
});

test('Verify UI element is visible', async ({ page }) => {
  // Navigate to the target homepage before checking page content.
  await page.goto(BASE_URL);

  // Verify the root HTML document is visible, confirming the page rendered.
  await expect(page.locator('html')).toBeVisible();
});
