import { APIRequestContext, Page, expect } from '@playwright/test';
import { API_URL, newUser } from './helpers';
import { LoginPage } from '../pages/LoginPage';

// Creates a brand-new user through the API (fast, no UI) and returns his data.
// We use the API here only as "setup", so every UI test starts with a clean account.
export async function createUserByApi(request: APIRequestContext) {
  const user = newUser();
  const response = await request.post(`${API_URL}/auth/signup`, {
    data: {
      name: user.name,
      email: user.email,
      password: user.password,
      rePassword: user.password,
      phone: user.phone,
    },
  });
  expect(response.ok(), 'signup API should succeed').toBeTruthy();
  return user;
}

// Logs in through the real login page (this is what a real user does).
export async function loginByUi(page: Page, email: string, password: string) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL(/\/home$/);
}