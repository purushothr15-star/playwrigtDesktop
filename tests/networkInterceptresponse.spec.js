const { test, expect, request } = require('@playwright/test')
const { APIUtils } = require('../utils/APIUtils')
const loginPayload = { userEmail: "purushoth.r.15@gmail.com", userPassword: "Aishwarya@06" };
const noOrderFOund = { "data": [], "message": "No Orders" }

const createOrderPayload = { orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
let response;
test.beforeAll('Network intercept', async () => {
    const apicontext = await request.newContext();
    const api = new APIUtils(apicontext, loginPayload);
    response = await api.createOrder(createOrderPayload);
})

test('netwrok intercept in response', async ({ page }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, response.token)
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(noOrderFOund);
            await route.fulfill(
                {
                    response,
                    body
                }
            )
        }
    );

    await page.locator("[routerlink*='myorders']").first().click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log(await page.locator('.mt-4').textContent());
})    