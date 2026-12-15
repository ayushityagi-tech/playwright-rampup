import { test as base, expect } from '@playwright/test';

const test = base.extend<{ myUser: string }, { myAppUrl: string }>({
  // 1. Test-scoped fixture: created fresh for every test
  myUser: async ({}, use) => {
    console.log('--> [Test-Scoped] Creating myUser for this test');
    await use('standard_user');
  },

  // 2. Worker-scoped fixture: created ONLY ONCE for the entire worker
  myAppUrl: [
    async ({}, use) => {
      console.log('==> [Worker-Scoped] Setting myAppUrl ONCE for the worker');
      await use('https://www.saucedemo.com');
    },
    { scope: 'worker' },
  ],
});

test.use({ storageState: { cookies: [], origins: [] } });

// Uses both fixtures to log in and verify products load
test('Test 1: Login and verify products page', async ({ page, myAppUrl, myUser }) => {
  await page.goto(myAppUrl);
  await page.getByPlaceholder('Username').fill(myUser);
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/.*inventory\.html/);
  await expect(page.getByText('Products')).toBeVisible();
});

// Reuses the exact same fixtures to log in and add an item to cart
test('Test 2: Login and add backpack to cart', async ({ page, myAppUrl, myUser }) => {
  await page.goto(myAppUrl);
  await page.getByPlaceholder('Username').fill(myUser);
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});