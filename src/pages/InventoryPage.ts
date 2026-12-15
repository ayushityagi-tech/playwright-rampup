import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByText('Products');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async verifyPageLoaded() {
    await this.verifyUrl(/.*inventory\.html/);
    await expect(this.pageTitle).toBeVisible();
  }

  async addProductToCart(productName: string) {
    const productCard = this.page.locator('.inventory_item').filter({ hasText: productName });
    await this.click(productCard.getByRole('button', { name: 'Add to cart' }));
  }

  async verifyCartCount(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }

  async goToCart() {
    await this.click(this.cartLink);
  }
}