const{test, expect} = require('@playwright/test');

let globalContext = null;
test.beforeAll(async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.getByPlaceholder('email@example.com').fill('purushoth.r.15@gmail.com');
    await page.getByPlaceholder('enter your passsword').fill('Aishwarya@06');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    globalContext = await browser.newContext({storageState:'state.json'});
});

test('contextCopy', async()=>{
    const page = await globalContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    await page.pause();

})