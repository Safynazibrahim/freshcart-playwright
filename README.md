# FreshCart – Playwright (TypeScript) automation

UI + API automation for the FreshCart e-commerce site
(https://safynazibrahim.github.io/fresh/home) using Playwright, Page Object Model and data-driven tests.

## Covered flows
| Area | Tests |
|------|-------|
| Register | valid register, duplicate email, password confirmation, 4 data-driven validation cases |
| Login | valid login, wrong password, disabled button, 4 data-driven validation cases |
| Search | matching search, search with no results |
| Cart | add to cart, quantity +/-, minimum quantity, remove |
| Checkout | checkout form, redirect to the Stripe payment page |
| API | products, signup, signin (401), cart without token (401), add to cart with token |
| Optional | Stripe test-card payment (skipped unless RUN_STRIPE=1) |

## Structure
```
tests/
  pages/   RegisterPage, LoginPage, ProductsPage, CartPage, CheckoutPage   (Page Object Model)
  data/    loginData.ts                                                     (data-driven tests)
  utils/   helpers.ts, auth.ts                                              (unique user, API setup, UI login)
  *.spec.ts
playwright.config.ts
```

## Run
```bash
npm install
npx playwright install chromium
npx playwright test                                  # all tests, headless
npx playwright test --headed                         # see the browser
npx playwright test login.spec.ts                    # one file
npx playwright test -g "TC-LOG-01"                   # one test by name
npx playwright show-report                           # open the HTML report
RUN_STRIPE=1 npx playwright test stripe-payment.optional.spec.ts --headed
```

## Notes
- Every test creates its own user through the API, so tests do not depend on each other.
- Card payment happens on Stripe's own page. The main test stops when the Stripe page opens.