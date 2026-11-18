const { test, expect } = require('@playwright/test');

test('Basic test', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.getByPlaceholder('email@example.com').fill('purushoth.r.15@gmail.com');
    await page.getByPlaceholder('enter your passsword').fill('Aishwarya@06');
    await page.locator('#login').click();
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
    zaraCard.locator('+div button').click();

    //fill check out
    
    const cvv =  await page.locator('.title').filter({ hasText: 'CVV Code ' }).locator('+input');
    //const cvvEle = await cvv;
    console.log(await cvv.count());
    await cvv.fill('242');
    await page.locator('.title').filter({ hasText: 'Name on Card ' }).locator('+input').fill('Purushoth'); 

    //select country
    await page.getByPlaceholder('Select Country').pressSequentially('ind');

    const dropDwnList = await page.locator('.form-group .ta-results');
   await dropDwnList.waitFor();
    const buttons = await dropDwnList.locator('button');

    const count = await buttons.count();
    console.log(count);
    for(let i = 0; i<count;i++){
        const value = await buttons.nth(i).locator('span').textContent();
        if(value.trim()==='India'){
           await  buttons.nth(i).click();
            break;
        }
        else{
            console.log(value.trim());
        }
    }

    await page.locator('.btnn.action__submit').click();

    const orderSuccessMessage = await page.locator('.hero-primary').textContent();
    await expect(await page.getByText(orderSuccessMessage)).toHaveText('Thankyou for the order.');
    const orderHistryPageLink = page.locator(`label[routerlink*='myorders']`);
    const orderNumber = await  page.locator('label.ng-star-inserted').textContent();

    const trimmedOrderNumber = orderNumber.slice(2, -2);

    await orderHistryPageLink.click();


    const orderPlaced = await page.locator('tbody tr th').filter({hasText:trimmedOrderNumber.trim()});

    const viewBtnOrder =  orderPlaced.locator('~ td button.btn-primary');

    await viewBtnOrder.click();


    







   



});