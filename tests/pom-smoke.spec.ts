import { test } from '@fixtures/page.fixtures';

test.describe('POM Smoke Suite', () => {
  // Start logged out to test LoginPage cleanly
  test.use({ storageState: { cookies: [], origins: [] } });

  test('login and add product to cart using POM fixtures', async ({
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.verifyPageLoaded();
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.verifyCartCount('1');
    await inventoryPage.goToCart();

    await cartPage.verifyItemInCart('Sauce Labs Backpack');
  });
});