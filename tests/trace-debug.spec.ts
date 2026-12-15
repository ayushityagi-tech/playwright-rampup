import { test, expect } from '@playwright/test';

test('debug broken checkout button using Trace Viewer', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');

  
  await page
    .locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack' })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  
  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL(/.*cart\.html/);

 
  await page.getByRole('button', { name: 'Proceed to Checkout' }).click();
 // await page.locator('[data-test="checkout"]').click();
});