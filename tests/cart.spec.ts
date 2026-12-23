import { test, expect } from '@playwright/test';
import { ProductsPage } from './pages/ProductsPage';
import { CartPage } from './pages/CartPage';
import { createUserByApi, loginByUi } from './utils/auth';

test.describe('Cart', () => {
  let cartPage: CartPage;

  test.beforeEach(async ({ page, request }) => {
    const user = await createUserByApi(request);
    await loginByUi(page, user.email, user.password);

    // Put one product in the cart, then open the cart page
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await productsPage.addProductToCart(0);
    await expect(productsPage.cartBadge).toHaveText('1');

    cartPage = new CartPage(page);
    await cartPage.goto();
    await cartPage.expectOpened();
  });

  test('TC-CART-01: the added product appears in the cart', async () => {
    await expect(cartPage.itemTitles).toHaveCount(1);
    await expect(cartPage.totalPrice).toBeVisible();
  });

  test('TC-CART-02: increase the quantity', async () => {
    await expect(cartPage.quantity).toHaveText('1');
    await cartPage.plusButton.click();
    await expect(cartPage.quantity).toHaveText('2');
  });

  test('TC-CART-03: the quantity cannot go below 1', async () => {
    await cartPage.minusButton.click();
    await expect(cartPage.quantity).toHaveText('1');
  });

  test('TC-CART-04: remove the product from the cart', async () => {
    await cartPage.removeButton.click();
    await expect(cartPage.itemTitles).toHaveCount(0);
  });
});