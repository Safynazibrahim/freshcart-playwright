import { Page, Locator, expect } from '@playwright/test';

// Page Object Model (POM): one class = one page.
// The class keeps the locators and the actions, the test files only tell the story.
export class RegisterPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly rePasswordInput: Locator;
  readonly phoneInput: Locator;
  readonly createButton: Locator;
  readonly serverError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByLabel('Name:');
    this.emailInput = page.getByLabel('Email:');
    this.passwordInput = page.getByLabel('Password:', { exact: true });
    this.rePasswordInput = page.getByLabel('rePassword:');
    this.phoneInput = page.getByLabel('Phone:');
    this.createButton = page.getByRole('button', { name: 'create' });
    // The red message under the form (backend error, like "Account Already Exists")
    this.serverError = page.locator('p.alert-danger');
  }

  async goto() {
    await this.page.goto('register');
    await expect(this.page.getByRole('heading', { name: 'Create Account' })).toBeVisible();
  }

  async register(user: { name: string; email: string; password: string; phone: string }) {
    await this.nameInput.fill(user.name);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.rePasswordInput.fill(user.password);
    await this.phoneInput.fill(user.phone);
    await this.createButton.click();
  }

  // Used by the data-driven validation test
  async fillField(field: 'name' | 'email' | 'password' | 'phone', value: string) {
    const inputs = {
      name: this.nameInput,
      email: this.emailInput,
      password: this.passwordInput,
      phone: this.phoneInput,
    };
    await inputs[field].fill(value);
    await inputs[field].blur(); // "blur" = leave the field, Angular shows the error after that
  }
}