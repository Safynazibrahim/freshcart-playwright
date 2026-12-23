import { test, expect } from '@playwright/test';
import { ProductsPage } from './pages/ProductsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { createUserByApi, loginByUi } from './utils/auth';

// OPTIONAL test: fills Stripe's TEST card on Stripe's own page.
// It is skipped by default because Stripe's page belongs to a third party:
//   - its HTML can change,
//   - Stripe can show a bot check,
//   - and FreshCart's success URL is hard-coded to http://localhost:4200.
// To try it:   RUN_STRIPE=1 npx playwright test stripe-payment.optional.spec.ts --headed
test.skip(!process.env.RUN_STRIPE, 'Optional: set RUN_STRIPE=1 to run it');

test('TC-PAY-01: pay with the Stripe test card 4242 4242 4242 4242', async ({ page, request }) => {
  const user = await createUserByApi(request);
  await loginByUi(page, user.email, user.password);

  const productsPage = new ProductsPage(page);
  await productsPage.goto();
  await productsPage.addProductToCart(0);
  await expect(productsPage.cartBadge).toHaveText('1');

  const cartPage = new CartPage(page);
  await cartPage.goto();
  await cartPage.onlinePaymentButton.click();

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillShippingAddress('Street 10, Nasr City', '01012345678', 'Cairo');
  await checkoutPage.submit();
  await page.waitForURL(/checkout\.stripe\.com/, { timeout: 30_000 });

  // Stripe test card (official test data from Stripe docs)
  await page.locator('#email').fill(user.email);
  await page.locator('#cardNumber').fill('4242424242424242');
  await page.locator('#cardExpiry').fill('1235');
  await page.locator('#cardCvc').fill('123');
  await page.locator('#billingName').fill('Safynaz Test');
  await page.getByTestId('hosted-payment-submit-button').click();

  // After a successful payment Stripe redirects to the success URL set in the app (/allorders)
  await page.waitForURL(/allorders/, { timeout: 60_000 });
});