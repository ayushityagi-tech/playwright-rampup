import { test, expect } from '@playwright/test';

// 1. Group related tests and apply a group-level tag ('@smoke') to all tests inside
test.describe('Inventory & Cart Organization', { tag: '@smoke' }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
  });

  // 2. Test with multiple tags (@smoke inherited + @cart) and a Jira annotation
  test(
    'add backpack to cart updates badge',
    {
      tag: '@cart',
      annotation: {
        type: 'Story',
        description: 'https://jira.example.com/browse/QA-104',
      },
    },
    async ({ page }) => {
      await page
        .locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' })
        .getByRole('button', { name: 'Add to cart' })
        .click();

      await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    }
  );

  // 3. Conditional skip: runs on Chromium & Firefox, skips cleanly on WebKit
  test('sort products by price low to high', { tag: '@regression' }, async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'Sorting dropdown animation is under investigation on WebKit');

    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    const firstPrice = page.locator('.inventory_item_price').first();
    await expect(firstPrice).toHaveText('$7.99');
  });
});

// 4. Separate group tagged '@regression' with a known bug marked as fixme
test.describe('Checkout Edge Cases', { tag: '@regression' }, () => {
  test.fixme('checkout with empty postal code shows validation error', async ({ page }) => {
    // Playwright skips this automatically and flags it as "fixme" in the report until the bug is resolved
    await page.goto('/checkout-step-one.html');
  });
});