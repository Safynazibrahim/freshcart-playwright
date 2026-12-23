import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly addToCartButtons: Locator;
  readonly productTitles: Locator;
  readonly cartBadge: Locator;
  readonly successToast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByPlaceholder('Search....');
    this.addToCartButtons = page.getByRole('button', { name: /Add To Cart/ });
    // every product card has an <h2 class="h4"> with the (shortened) title
    this.productTitles = page.locator('h2.h4');
    // the small number on the cart icon in the navbar
    this.cartBadge = page.locator('a[href$="/cart"] .badge');
    this.successToast = page.locator('.toast-success');
  }

  async goto() {
    await this.page.goto('products');
    // The products appear only after the API answers, so we wait for the search box
    await expect(this.searchBox).toBeVisible();
    await expect(this.addToCartButtons.first()).toBeVisible();
  }

  async search(text: string) {
    await this.searchBox.fill(text);
  }

  async addProductToCart(index = 0) {
    await this.addToCartButtons.nth(index).click();
  }
}