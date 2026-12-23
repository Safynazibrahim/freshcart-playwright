import { test, expect } from '@playwright/test';
import { ProductsPage } from './pages/ProductsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { createUserByApi, loginByUi } from './utils/auth';

// Full user journey: login -> add product -> cart -> checkout -> Stripe payment page.
// FreshCart sends the user to a Stripe page (a different website) to enter the card,
// so our automated test stops when we arrive there and checks that the page is Stripe's.
async function goToCheckoutPage(page: import('@playwright/test').Page, request: import('@playwright/test').APIRequestContext) {
  const user = await createUserByApi(request);
  await loginByUi(page, user.email, user.password);

  const productsPage = new ProductsPage(page);
  await productsPage.goto();
  await productsPage.addProductToCart(0);
  await expect(productsPage.cartBadge).toHaveText('1');

  const cartPage = new CartPage(page);
  await cartPage.goto();
  await cartPage.expectOpened();
  await cartPage.onlinePaymentButton.click();

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.expectOpened();
  return checkoutPage;
}

test.describe('Checkout', () => {
  test('TC-CHK-01: Online Payment opens the checkout form', async ({ page, request }) => {
    await goToCheckoutPage(page, request);
    await expect(page).toHaveURL(/\/payment\//);
  });

  test('TC-CHK-02: submitting the shipping address redirects to the Stripe payment page', async ({ page, request }) => {
    const checkoutPage = await goToCheckoutPage(page, request);

    await checkoutPage.fillShippingAddress('Street 10, Nasr City', '01012345678', 'Cairo');
    await checkoutPage.submit();

    // The app calls the API, gets a Stripe session URL and opens it in the same tab
    await page.waitForURL(/checkout\.stripe\.com/, { timeout: 30_000 });
    await expect(page).toHaveURL(/checkout\.stripe\.com/);
  });
});