import { test, expect } from '@playwright/test';
import { API_URL, newUser } from './utils/helpers';

// API tests with Playwright's built-in "request" fixture (same idea as Postman).
// No browser opens here, so these tests are very fast.
test.describe('FreshCart API', () => {
  test('API-01: GET /products returns a list of products', async ({ request }) => {
    const response = await request.get(`${API_URL}/products`);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.data.length).toBeGreaterThan(0);
  });

  test('API-02: POST /auth/signup creates a new account', async ({ request }) => {
    const user = newUser();
    const response = await request.post(`${API_URL}/auth/signup`, {
      data: { ...user, rePassword: user.password },
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.message).toBe('success');
    expect(body.token).toBeTruthy();
  });

  test('API-03: POST /auth/signin with a wrong password returns 401', async ({ request }) => {
    const user = newUser();
    await request.post(`${API_URL}/auth/signup`, { data: { ...user, rePassword: user.password } });

    const response = await request.post(`${API_URL}/auth/signin`, {
      data: { email: user.email, password: 'Wrong@123' },
    });
    expect(response.status()).toBe(401);
  });

  test('API-04: GET /cart without a token is rejected', async ({ request }) => {
    const response = await request.get(`${API_URL}/cart`);
    expect(response.status()).toBe(401);
  });

  test('API-05: add a product to the cart with a valid token', async ({ request }) => {
    // 1) create user -> we get a token in the response
    const user = newUser();
    const signup = await request.post(`${API_URL}/auth/signup`, {
      data: { ...user, rePassword: user.password },
    });
    const { token } = await signup.json();

    // 2) take the id of the first product
    const products = await (await request.get(`${API_URL}/products`)).json();
    const productId = products.data[0]._id;

    // 3) add it to the cart (this API expects the token in a header called "token")
    const response = await request.post(`${API_URL}/cart`, {
      headers: { token },
      data: { productId },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe('success');
    expect(body.numOfCartItems).toBe(1);
  });
});