import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly itemTitles: Locator;
  readonly totalPrice: Locator;
  readonly plusButton: Locator;
  readonly minusButton: Locator;
  readonly quantity: Locator;
  readonly removeButton: Locator;
  readonly onlinePaymentButton: Locator;
  readonly emptyMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Shop Cart' });
    this.itemTitles = page.locator('.borders-bottom h3'); // one <h3> per product row
    this.totalPrice = page.getByText('Total Cart Price:');
    this.plusButton = page.getByRole('button', { name: '+', exact: true });
    this.minusButton = page.getByRole('button', { name: '-', exact: true });
    // The number is a <span> placed just before the "+" button (XPath axis: preceding-sibling)
    this.quantity = this.plusButton.locator('xpath=preceding-sibling::span');
    this.removeButton = page.getByRole('button', { name: 'Remove' });
    this.onlinePaymentButton = page.getByRole('button', { name: 'Online Payment' });
    this.emptyMessage = page.getByText('Your Cart Is Empty');
  }

  async goto() {
    await this.page.goto('cart');
  }

  async expectOpened() {
    await expect(this.heading).toBeVisible();
  }
}