import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { createUserByApi } from './utils/auth';
import { invalidLoginCases } from './data/loginData';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('TC-LOG-01: login with valid credentials opens the home page', async ({ page, request }) => {
    const user = await createUserByApi(request); // setup: a fresh account
    await loginPage.login(user.email, user.password);

    await expect(page).toHaveURL(/\/home$/);
    // the token is saved in localStorage by the app after a successful login
    const token = await page.evaluate(() => localStorage.getItem('etoken'));
    expect(token).not.toBeNull();
  });

  test('TC-LOG-02: login with a wrong password shows an error', async ({ page, request }) => {
    const user = await createUserByApi(request);
    await loginPage.login(user.email, 'Wrong@123');

    await expect(loginPage.serverError).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LOG-03: Sign In button is disabled when the form is empty', async () => {
    await expect(loginPage.signInButton).toBeDisabled();
  });

  // DATA-DRIVEN: the rows come from tests/data/loginData.ts
  for (const data of invalidLoginCases) {
    test(`TC-LOG-04: validation message - ${data.title}`, async ({ page }) => {
      await loginPage.fillAndLeave(data.email, data.password);
      await expect(page.getByText(data.error)).toBeVisible();
      await expect(loginPage.signInButton).toBeDisabled();
    });
  }
});