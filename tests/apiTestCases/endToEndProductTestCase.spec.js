import { test, expect } from '@playwright/test';
import { loginPayload } from '../../payloads/login'
import carts from '../../payloads/carts.json'
import updateProduct from '../../payloads/updateProduct.json'
import { loginFunction, responseCodeFuction, getAuthHeaders, createCartFunction, updateProductFunction, getProductFunction } from '../../utility/helperFunctions'

let userLoginPayload;
let token;
let firstname;
let email;
let title;
let price;

test.describe.serial('Product end to end test suite', () => {
    test('Test Case 1: Login (Token-based Auth)', async ({ request }) => {
        userLoginPayload = loginPayload("emilys", "emilyspass");
        const response = await loginFunction(request, userLoginPayload);
        responseCodeFuction(response, 200);
        const jsonResponse = await response.json();
        expect(jsonResponse.accessToken).toBeTruthy();
        expect(jsonResponse.refreshToken).toBeTruthy();
        expect(jsonResponse.username).toBeTruthy();
        expect(jsonResponse.email).toBeTruthy();
        expect(jsonResponse.firstName).toBeTruthy();
        expect(jsonResponse.lastName).toBeTruthy();
        expect(jsonResponse.gender).toBeTruthy();
        expect(jsonResponse.image).toBeTruthy();
        token = jsonResponse.accessToken;
        firstname = jsonResponse.firstName;
        email = jsonResponse.email
    });

    test('Test Case 2: Get Authenticated User', async ({ request }) => {
        const headers = getAuthHeaders(token);
        const response = await request.get('auth/me', headers);
        responseCodeFuction(response, 200);
        const jsonResponse = await response.json();
        expect(jsonResponse.firstName).toEqual(firstname);
        expect(jsonResponse.email).toEqual(email);
    });


    test('Test Case 3: Create a New Cart', async ({ request }) => {
        const headers = getAuthHeaders(token);
        const response = await createCartFunction(request, { data: carts, ...headers });
        responseCodeFuction(response, 201);
        const jsonResponse = await response.json();
        expect(jsonResponse.products[0].id).toEqual(1);
        expect(jsonResponse.products[1].id).toEqual(50);
        const total = (jsonResponse.products[0].price) * (jsonResponse.products[0].quantity) + (jsonResponse.products[1].price) * (jsonResponse.products[1].quantity);
        expect(jsonResponse.total).toEqual(total);
        const totalDiscountedPrice = (jsonResponse.products[0].discountedPrice) + (jsonResponse.products[1].discountedPrice);
        expect(jsonResponse.discountedTotal).toEqual(totalDiscountedPrice);
    });

    test('Test Case 4: Update Product Info', async ({ request }) => {
        title = updateProduct.title;
        price = updateProduct.price;
        const headers = getAuthHeaders(token);
        const response = await updateProductFunction(request, 1, { data: updateProduct, ...headers });
        responseCodeFuction(response, 200);
        const jsonResponse = await response.json();
        expect(jsonResponse.title).toEqual(title);
        expect(jsonResponse.price).toEqual(price);
    });

    test('Test Case 5: Validate Schema of a Product', async ({ request }) => {
        const headers = getAuthHeaders(token);
        const response = await getProductFunction(request, 1, headers);
        responseCodeFuction(response, 200);
        const jsonResponse = await response.json();
        expect(jsonResponse.id).toEqual(1);
        console.log(jsonResponse);
    });

    test('Test Case 6: Negative Scenario - Invalid Login', async ({ request }) => {
        userLoginPayload = loginPayload("invalid", "wrong");
        const response = await loginFunction(request, userLoginPayload);
        responseCodeFuction(response, 400);
    });
});
