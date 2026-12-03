const { test, expect, request } = require('@playwright/test');

const loginPayload = { userEmail: "purushoth.r.15@gmail.com", userPassword: "Aishwarya@06" };

test.skip('API token', async ({page}) => {
    const apiContext = await request.newContext();

    const response = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: loginPayload
        }
    );  

    const logInResPonseJson = await response.json();
    const token = logInResPonseJson.token;

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, token);
    await page.goto('https://rahulshettyacademy.com/client');
    const homePageText = await page.getByText('Automation Practice');
    //await homePageText.waitFor();
    await  expect(homePageText).toBeVisible();

    await expect(await page.title()).toBe(`Let's Shop`);
    await page.locator('div.card-body').last().waitFor();
    const prods = await page.locator('div.card-body');
    const prodCount = await prods.count();
    for (let i = 0; i < prodCount; i++) {
        const currProdText = await prods.nth(i).locator('b').textContent();
        if (currProdText.includes('ZARA COAT 3')) {
            await prods.nth(i).getByText(' Add To Cart').click();
            break;
        }
    }


    await page.locator(`[routerlink*='cart']`).click();
    const cartProd = page.locator('h3').filter({ hasText: 'ZARA COAT 3' });
    await expect(await cartProd.textContent()).toBe('ZARA COAT 3');
    // Click Checkout 
    const zaraCard = await page.locator('.cart').filter({ hasText: 'ZARA COAT 3' });
    await zaraCard.locator('+div button').click();
})
