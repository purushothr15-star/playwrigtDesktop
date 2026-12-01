const{test, expect} = require('@playwright/test')


test('netwrok abort', async ({page})=>{
    page.route("**/*.{jpg,png,jpeg}", route=>route.abort());

     await page.on('request', request=>console.log(request.url()));

    await page.on('response', response=> console.log(response.url(), response.status()));

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await page.getByPlaceholder('email@example.com').fill('purushoth.r.15@gmail.com');

    await page.getByPlaceholder('enter your passsword').fill('Aishwarya@06');

    await page.locator('#login').click();

    await page.locator("[routerlink*='myorders']").first().click();

    //await page.getByRole('button', { name: 'View' }).first().click();

    await page.pause();
})