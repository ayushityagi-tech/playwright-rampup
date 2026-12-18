import { test } from '@fixtures/page.fixtures';
import { USERS, PRODUCTS, ERROR_MESSAGES } from '@data/testData';

test.describe('POM Smoke Suite', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('login and add product to cart using POM fixtures', async ({
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await inventoryPage.verifyPageLoaded();
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.verifyCartCount('1');
    await inventoryPage.goToCart();

    await cartPage.verifyItemInCart(PRODUCTS.backpack);
  });

  test('locked out user sees error message', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);
    await loginPage.verifyErrorMessage(ERROR_MESSAGES.lockedOut);
  });
});