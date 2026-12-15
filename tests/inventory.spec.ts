import { test, expect } from '@playwright/test';

test('opens inventory page already logged in', async ({ page }) => {
  // No login steps needed
  await page.goto('https://www.saucedemo.com/inventory.html');

  await expect(page.getByText('Products')).toBeVisible();
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});