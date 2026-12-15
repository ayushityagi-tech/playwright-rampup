import { test as base, expect, Page } from '@playwright/test';
import loginUsers from '../test-data/login-users.json';

// 1. Define simple names for our 2 custom fixtures
type MyFixtures = {
  inventoryPage: Page; // Test-scoped: opens a fresh inventory page for each test
};

type MyWorkerFixtures = {
  checkoutDetails: { firstName: string; lastName: string; zip: string }; // Worker-scoped: created once
};

// 2. Create our custom 'test' with both fixtures
const test = base.extend<MyFixtures, MyWorkerFixtures>({
  // Worker-scoped: runs ONCE for the whole worker
  checkoutDetails: [
    async ({}, use) => {
      console.log('>> Worker setup: preparing checkout details once');
      await use({
        firstName: 'Ayushi',
        lastName: 'Tyagi',
        zip: '110001',
      });
    },
    { scope: 'worker' },
  ],

  // Test-scoped: runs BEFORE EACH test
  inventoryPage: async ({ page }, use) => {
    console.log('>> Test setup: opening inventory page');
    await page.goto('/inventory.html');
    await use(page);
  },
});

// 3. Authenticated flow using both custom fixtures + test.step + soft/poll assertions
test.describe('Storefront End-to-End Flow', () => {
  test(
    'add item to cart and complete checkout',
    { tag: ['@smoke', '@capstone'] },
    async ({ inventoryPage, checkoutDetails }) => {
      await test.step('Verify products loaded on inventory page', async () => {
        await expect.soft(inventoryPage.locator('.title')).toHaveText('Products');
        await expect.soft(inventoryPage.locator('.inventory_item')).toHaveCount(6);
      });

      await test.step('Add backpack and check cart badge', async () => {
        await inventoryPage
          .locator('.inventory_item')
          .filter({ hasText: 'Sauce Labs Backpack' })
          .getByRole('button', { name: 'Add to cart' })
          .click();

        await expect
          .poll(async () => inventoryPage.locator('.shopping_cart_badge').textContent())
          .toBe('1');
      });

      await test.step('Fill checkout form and place order', async () => {
        await inventoryPage.locator('.shopping_cart_link').click();
        await expect(inventoryPage.locator('.cart_item')).toBeVisible();

        await inventoryPage.getByRole('button', { name: 'Checkout' }).click();
        await inventoryPage.getByPlaceholder('First Name').fill(checkoutDetails.firstName);
        await inventoryPage.getByPlaceholder('Last Name').fill(checkoutDetails.lastName);
        await inventoryPage.getByPlaceholder('Zip/Postal Code').fill(checkoutDetails.zip);

        await inventoryPage.getByRole('button', { name: 'Continue' }).click();
        await inventoryPage.getByRole('button', { name: 'Finish' }).click();

        await expect(inventoryPage.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
      });
    }
  );
});

// 4. Data-driven login tests (5 rows from JSON, starting logged out)
test.describe('Data-Driven Login Checks', { tag: '@regression' }, () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  for (const user of loginUsers) {
    test(`login check: ${user.scenario}`, async ({ page }) => {
      await page.goto('/');
      await page.getByPlaceholder('Username').fill(user.username);
      await page.getByPlaceholder('Password').fill(user.password);
      await page.getByRole('button', { name: 'Login' }).click();

      if (user.shouldSucceed) {
        await expect(page).toHaveURL(/.*inventory\.html/);
        await expect(page.getByText(user.expectedText)).toBeVisible();
      } else {
        await expect(page.locator('[data-test="error"]')).toContainText(user.expectedText);
      }
    });
  }
});