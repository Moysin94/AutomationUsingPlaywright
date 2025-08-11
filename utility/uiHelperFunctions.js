import { expect } from '@playwright/test';
import selectors from '../pages/selectors.json'

export async function loginFunction(page, username, password) {
    await page.goto('https://www.saucedemo.com/');
    await page.fill(selectors.logingPage.userNameText, username);
    await page.fill(selectors.logingPage.passwordText, password);
    await page.click(selectors.logingPage.loginButton);
}

export async function addToCart(page) {
    const addToCart = page.locator(selectors.productPage.addToCartFirstProdcut);
    await expect(addToCart).toBeVisible();
    await addToCart.click();
}

export async function navigateToCart(page) {
    await page.click(selectors.navigationBar.cartBadge);
}

export async function continueCheckoutFunction(page) {
    await page.click(selectors.cartPage.checkoutButton);
}

export async function checkoutDetailProcessFuction(page, userFirstName, userLastName, userPostCode) {
    await page.fill(selectors.checkoutPage.userFirstNameText, userFirstName);
    await page.fill(selectors.checkoutPage.userLastNameText, userLastName);
    await page.fill(selectors.checkoutPage.postCodeText, userPostCode);
}

export async function continueCheckoutFinalFunction(page){
    await page.click(selectors.checkoutPage.continueButton)
}

export async function finishCheckoutFunction(page){
    await page.click(selectors.checkoutOverViewPage.finishCheckoutButton)
}