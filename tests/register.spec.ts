import { test, expect } from '@playwright/test';
import { RegisterPage } from './pages/RegisterPage';
import { newUser } from './utils/helpers';
import { invalidRegisterCases } from './data/loginData';

test.describe('Register', () => {
  let registerPage: RegisterPage;

  // beforeEach runs before EVERY test in this describe block
  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await registerPage.goto();
  });

  test('TC-REG-01: register with valid data redirects to login', async ({ page }) => {
    await registerPage.register(newUser());
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-REG-02: register with an existing email shows an error', async ({ page }) => {
    const user = newUser();

    // first time -> success and the app moves to the login page
    await registerPage.register(user);
    await expect(page).toHaveURL(/\/login$/);

    // second time with the SAME email -> the backend refuses
    await registerPage.goto();
    await registerPage.register(user);
    await expect(registerPage.serverError).toBeVisible();
    await expect(page).toHaveURL(/\/register$/);
  });

  test('TC-REG-03: password confirmation must match', async () => {
    const user = newUser();
    await registerPage.nameInput.fill(user.name);
    await registerPage.emailInput.fill(user.email);
    await registerPage.passwordInput.fill(user.password);
    await registerPage.rePasswordInput.fill('Different@1');
    await registerPage.rePasswordInput.blur();

    await expect(registerPage.page.getByText('Password confirmation is incorrect')).toBeVisible();
    await expect(registerPage.createButton).toBeDisabled();
  });

  // DATA-DRIVEN: one test body, many data rows -> Playwright creates one test per row
  for (const data of invalidRegisterCases) {
    test(`TC-REG-04: validation message - ${data.title}`, async ({ page }) => {
      await registerPage.fillField(data.field as 'name' | 'email' | 'password' | 'phone', data.value);
      await expect(page.getByText(data.error)).toBeVisible();
      await expect(registerPage.createButton).toBeDisabled();
    });
  }
});