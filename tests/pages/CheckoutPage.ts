import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly detailsInput: Locator;
  readonly phoneInput: Locator;
  readonly cityInput: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Check Out' });
    this.detailsInput = page.getByLabel('Details:');
    this.phoneInput = page.getByLabel('Phone:');
    this.cityInput = page.getByLabel('City:');
    this.checkoutButton = page.getByRole('button', { name: 'Check Out' });
  }

  async fillShippingAddress(details: string, phone: string, city: string) {
    await this.detailsInput.fill(details);
    await this.phoneInput.fill(phone);
    await this.cityInput.fill(city);
  }

  async submit() {
    await this.checkoutButton.click();
  }

  async expectOpened() {
    await expect(this.heading).toBeVisible();
  }
}