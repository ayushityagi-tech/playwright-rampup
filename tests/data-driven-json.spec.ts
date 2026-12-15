import { test, expect } from '@playwright/test';

import loginUsers from '../test-data/login-users.json';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Data-Driven Login Tests (JSON)', () => {
  for (const data of loginUsers) {
    test(`[${data.scenario}] as "${data.username || 'blank'}"`, async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');

      // Fill username and password using the current row's values
      await page.getByPlaceholder('Username').fill(data.username);
      await page.getByPlaceholder('Password').fill(data.password);
      await page.getByRole('button', { name: 'Login' }).click();

      if (data.shouldSucceed) {
        await expect(page).toHaveURL(/.*inventory\.html/);
        await expect(page.getByText(data.expectedText)).toBeVisible();
      } else {
        await expect(page.locator('[data-test="error"]')).toContainText(data.expectedText);
      }
    });
  }
});