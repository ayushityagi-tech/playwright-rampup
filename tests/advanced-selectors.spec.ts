import { test, expect } from '@playwright/test';

test.describe('Advanced Selectors (getByRole + filter + chaining + nth)', () => {
  test('1-3: SauceDemo product cards with filter(hasText), filter(has) & chaining', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/inventory.html');

    //  filter({ hasText }) + chained getByRole('button')
    const backpackCard = page
      .locator('.inventory_item')
      .filter({ hasText: 'Sauce Labs Backpack' });
    await backpackCard.getByRole('button', { name: 'Add to cart' }).click();

    //  filter({ hasText }) + chained getByRole('link')
    // const bikeLightLink = page
    //   .locator('.inventory_item')
    //   .filter({ hasText: 'Sauce Labs Bike Light' })
    //   .getByRole('link', { name: 'Sauce Labs Bike Light' });
    // await expect(bikeLightLink).toBeVisible();

  //  filter({ hasText }) narrows to the title button (ignoring the image button)
    const bikeLightTitle = page
      .locator('.inventory_item')
      .filter({ hasText: 'Sauce Labs Bike Light' })
      .getByRole('button', { name: 'View details for Sauce Labs Bike Light' })
      .filter({ hasText: 'Sauce Labs Bike Light' });
    await expect(bikeLightTitle).toBeVisible();

    //  filter({ has: childLocator }) — finds only cards that currently have a "Remove" button
    const addedCards = page.locator('.inventory_item').filter({
      has: page.getByRole('button', { name: 'Remove' }),
    });
    await expect(addedCards).toHaveCount(1);
    await expect(addedCards).toContainText('Sauce Labs Backpack');
  });

  test('4-5: Table row filtering and .nth() positional selection', async ({ page }) => {
    //  Semantic table row filtering instead of XPath
    await page.goto('https://the-internet.herokuapp.com/tables');
    const doeRow = page
      .locator('#table1')
      .getByRole('row')
      .filter({ hasText: 'Doe' });
    await expect(doeRow.getByRole('link', { name: 'edit' })).toBeVisible();
    await expect(doeRow.getByRole('link', { name: 'delete' })).toBeVisible();

    // Role + .nth() instead of legacy layout selectors (:below / :right-of)
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    const secondCheckbox = page.getByRole('checkbox').nth(1);
    await expect(secondCheckbox).toBeChecked();
  });
});