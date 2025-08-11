// tests/login.spec.js
import { test, expect } from '@playwright/test';
import selectors from '../../pages/selectors.json'
import { loginFunction, addToCart, navigateToCart, continueCheckoutFunction, continueCheckoutFinalFunction, checkoutDetailProcessFuction, finishCheckoutFunction } from '../../utility/uiHelperFunctions.js'

test.describe.serial('end to end test suite', () => {
    test('Test Case 1: Login Test', async ({ page }) => {
        //Test Case 1: Login Test
        await loginFunction(page, 'standard_user', 'secret_sauce')
        await expect(page).toHaveURL(/.*inventory/);
        await expect(page.locator(selectors.productPage.pageTitle)).toHaveText('Products');

        //Test Case 2: Add to Cart
        await addToCart(page);
        const cartBadge = page.locator(selectors.navigationBar.cartBadge);
        await expect(cartBadge).toHaveText('1');

        //Test Case 3: Cart Verification
        await navigateToCart(page);
        const productNameInCart = await page.textContent(selectors.cartPage.productTitle);
        expect(productNameInCart).toContain('Sauce Labs Backpack');

        //Test Case 4: Checkout – Enter Personal Details
        await continueCheckoutFunction(page);
        await checkoutDetailProcessFuction(page, 'John', 'Doe', '12345')
        await continueCheckoutFinalFunction(page);
        const title = await page.textContent(selectors.checkoutOverViewPage.pageTitle);
        expect(title).toBe('Checkout: Overview');
        const products = await page.locator(selectors.checkoutOverViewPage.productTitle).allTextContents();
        expect(products).toContain('Sauce Labs Backpack');


        //Test Case 5: Finish the Order
        await finishCheckoutFunction(page);
        const thankYouMessage = await page.textContent(selectors.checkoutCompletePage.checkoutThanksMessage);
        expect(thankYouMessage).toBe('Thank you for your order!');
        const pageTitle = await page.textContent(selectors.checkoutCompletePage.pageTitle);
        expect(pageTitle).toBe('Checkout: Complete!');
        await page.click(selectors.checkoutCompletePage.backHomeButton);
        await expect(page.locator(selectors.productPage.pageTitle)).toHaveText('Products');
    });
});
