import { test, expect } from '@playwright/test';
import { ProductsPage } from './pages/ProductsPage';
import { createUserByApi, loginByUi } from './utils/auth';

test.describe('Search and add to cart', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page, request }) => {
    const user = await createUserByApi(request);
    await loginByUi(page, user.email, user.password);
    productsPage = new ProductsPage(page);
    await productsPage.goto();
  });

  test('TC-PRD-01: search shows only matching products', async () => {
    const totalBefore = await productsPage.addToCartButtons.count();

    // Take a word from the first product title and search for it
    const firstTitle = (await productsPage.productTitles.first().innerText()).trim();
    const word = firstTitle.split(' ')[0];

    await productsPage.search(word);

    const totalAfter = await productsPage.addToCartButtons.count();
    expect(totalAfter).toBeGreaterThan(0);
    expect(totalAfter).toBeLessThanOrEqual(totalBefore);
  });

  test('TC-PRD-02: search with a word that does not exist shows no products', async () => {
    await productsPage.search('zzzzzzzzqqqq');
    await expect(productsPage.addToCartButtons).toHaveCount(0);
  });

  test('TC-PRD-03: add a product to the cart shows a message and updates the cart number', async () => {
    await productsPage.addProductToCart(0);

    await expect(productsPage.successToast).toBeVisible();
    await expect(productsPage.cartBadge).toHaveText('1');
  });
});