const {test, expect} = require('@playwright/test')


test('alert', async ({page})=>{
    await page.goto('https://demo.automationtesting.in/Alerts.html#google_vignette');

    await page.on('dialog', async dialog =>{
        const message = await  dialog.message();
        console.log(message);
         dialog.accept();
    })

    await page.locator(`[onclick='alertbox()']`).click();
    await page.pause();
})

//test run