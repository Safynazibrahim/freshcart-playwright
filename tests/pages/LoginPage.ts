import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly serverError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByLabel('Email:');
    this.passwordInput = page.getByLabel('Password:');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.serverError = page.locator('p.alert-danger');
  }

  async goto() {
    await this.page.goto('login');
    await expect(this.page.getByRole('heading', { name: 'Login' })).toBeVisible();
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  // Types the values and leaves the fields, so the validation messages appear
  async fillAndLeave(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.emailInput.blur();
    await this.passwordInput.fill(password);
    await this.passwordInput.blur();
  }
}