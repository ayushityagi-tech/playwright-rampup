// import { test, expect } from '@playwright/test';

// test.describe('2 Seeded Flaky Tests', () => {
//   // FLAKY TEST 1: Uses an instant .count() check without waiting
//   test('flaky 1: check products on inventory page', async ({ page }) => {
//     await page.goto('/inventory.html', { waitUntil: 'commit' })

//     // BUG: .count() checks immediately without waiting for items to load
//     const count = await page.locator('.inventory_item').count();
//     expect(count).toBe(6);
//   });

//   // FLAKY TEST 2: Uses .isVisible() right after clicking a link
//   test('flaky 2: check backpack in cart', async ({ page }) => {
//     await page.goto('/inventory.html');
//     await page.getByRole('button', { name: 'Add to cart' }).first().click();
//     await page.locator('.shopping_cart_link').click();

//     // BUG: .isVisible() does NOT wait for the cart page to finish opening
//     const visible = await page.locator('.cart_item').isVisible();
//     expect(visible).toBe(true);
//   });
// });



import { test, expect } from '@playwright/test';

test.describe('2 Fixed & Stabilized Tests', () => {
  test('fixed 1: check products on inventory page', async ({ page }) => {
    await page.goto('/inventory.html');

    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('fixed 2: check backpack in cart', async ({ page }) => {
    await page.goto('/inventory.html');
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.cart_item')).toBeVisible();
  });

  test('quarantined: known broken checkout bug', { tag: '@quarantine' }, async ({ page }) => {
    await page.goto('/inventory.html');
  });
});