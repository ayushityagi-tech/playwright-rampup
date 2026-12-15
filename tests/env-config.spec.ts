import { test, expect } from '@playwright/test';

// Start logged out to test login with environment-specific credentials
test.use({ storageState: { cookies: [], origins: [] } });

test(`login using ${process.env.ENV_NAME} environment config`, async ({ page }) => {
  // Uses baseURL from playwright.config.ts automatically
  await page.goto('/');

  await page.getByPlaceholder('Username').fill(process.env.APP_USER ?? '');
  await page.getByPlaceholder('Password').fill(process.env.APP_PASS ?? '');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/.*inventory\.html/);
  await expect(page.getByText('Products')).toBeVisible();
});