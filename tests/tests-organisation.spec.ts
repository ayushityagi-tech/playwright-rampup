import { test, expect } from '@playwright/test';

test.describe('SauceDemo Checkout & Cart Organisation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
  });

  test(
    'complete checkout flow with soft assertions and polling',
    { tag: ['@smoke', '@checkout'] },
    async ({ page }) => {
      await test.step('Verify inventory page header and item count', async () => {
        await expect.soft(page.locator('.title')).toHaveText('Products');
        await expect.soft(page.locator('.inventory_item')).toHaveCount(6);
      });

      await test.step('Add Sauce Labs Backpack and poll cart badge', async () => {
        await page
          .locator('.inventory_item')
          .filter({ hasText: 'Sauce Labs Backpack' })
          .getByRole('button', { name: 'Add to cart' })
          .click();

        await expect
          .poll(async () => {
            return await page.locator('.shopping_cart_badge').textContent();
          })
          .toBe('1');
      });

      await test.step('Proceed to checkout and fill customer details', async () => {
        await page.locator('.shopping_cart_link').click();
        await page.getByRole('button', { name: 'Checkout' }).click();

        await page.getByPlaceholder('First Name').fill('Ayushi');
        await page.getByPlaceholder('Last Name').fill('Tyagi');
        await page.getByPlaceholder('Zip/Postal Code').fill('110001');
        await page.getByRole('button', { name: 'Continue' }).click();
      });

      await test.step('Finish order and verify confirmation message', async () => {
        await page.getByRole('button', { name: 'Finish' }).click();
        await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
      });
    }
  );

  test('sort products by price high to low', { tag: '@regression' }, async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$49.99');
  });
});