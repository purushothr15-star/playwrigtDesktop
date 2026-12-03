const { expect } = require('@playwright/test')


class OrderPage {
    constructor(page) {
        this.page = page;
        this.cntryDropDown = this.page.getByPlaceholder('Select Country');
        this.placeOrderBtn = this.page.locator('.btnn.action__submit');
        this.succesMessage = this.page.locator('.hero-primary');
    }

    async fillOrderDeatils(cvvNum, name, text, contry) {
        const cvv = await this.page.locator('.title').filter({ hasText: 'CVV Code ' }).locator('+input');
        //const cvvEle = await cvv;
        //console.log(await cvv.count());
        await cvv.fill(cvvNum);
        await this.page.locator('.title').filter({ hasText: 'Name on Card ' }).locator('+input').fill(name);
        this.selectCountry(text, contry);
    }


    //select country
    async selectCountry(text, contry) {
        await this.cntryDropDown.pressSequentially(text);
        const dropDwnList = await this.page.locator('.form-group .ta-results');
        await dropDwnList.waitFor();
        const buttons = await dropDwnList.locator('button');
        const count = await buttons.count();
        console.log(count);
        for (let i = 0; i < count; i++) {
            const value = await buttons.nth(i).locator('span').textContent();
            const valueTrimed = value.trim().toLowerCase();
            if (valueTrimed === contry.toLowerCase()) {
                await buttons.nth(i).click();
                break;
            }
            else {
                console.log(valueTrimed);
            }
        }
    }

    //placeOrder
    async placeOrder() {
        await this.placeOrderBtn.waitFor();
        await this.placeOrderBtn.click();
        await this.page.screenshot({
            path: 'afterPlaceOrder.png',
            fullPage: true
        });
        await expect(await this.succesMessage).toContainText('Thankyou for the order.');
    }

}

module.exports = { OrderPage }

