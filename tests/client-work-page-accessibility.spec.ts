import { test, expect } from '@playwright/test';

test('Verify Client Work page is accessible via Services menu', async ({ page }) => {
  // Step 1: Navigate to the EPAM homepage
  await page.goto('https://www.epam.com/');

  // Step 2: Select "Services" from the header menu
  await page.getByRole('link', { name: 'Services' }).nth(1).click();

  // Step 3: Click the "Explore Our Client Work" link
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Step 4: Verify that "Client Work" text is visible on the page
  await expect(page.getByRole('heading', { name: /Client.*Work/i })).toBeVisible();
});