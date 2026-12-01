import { test, expect } from '@playwright/test'

 

test('Intercept network request and get the details of not my account', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await page.getByPlaceholder('email@example.com').fill('purushoth.r.15@gmail.com');

    await page.getByPlaceholder('enter your passsword').fill('Aishwarya@06');

    await page.locator('#login').click();

    await page.locator("[routerlink*='myorders']").first().click();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", route=>route.continue({
        url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"
    }))

    await page.getByRole('button', { name: 'View' }).first().click();

    await page.pause();

})