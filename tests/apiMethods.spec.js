const {APIUtils} = require('../utils/APIUtils');
const{test, expect, request} = require('@playwright/test');

const loginPayload = { userEmail: "purushoth.r.15@gmail.com", userPassword: "Aishwarya@06" };

const createOrderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let response= null;
test.beforeAll(async()=>{
    const apiContext = await request.newContext();
    const apiutils = new APIUtils(apiContext, loginPayload);
    response = await apiutils.createOrder(createOrderPayload);
});

test('login using api', async({page})=>{
    await page.addInitScript(value=>{
        window.localStorage.setItem('token', value)
    }, response.token);

    await page.goto('https://rahulshettyacademy.com/client');
    const homePageText = await page.getByText('Automation Practice');

    await page.locator(`[routerlink*='myorders']`).click();
    
})