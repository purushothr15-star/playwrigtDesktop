

class OrderSucessPage {
    constructor(page) {
        this.page = page;
        this.orderHistryPageLink = page.locator(`label[routerlink*='myorders']`);
        this.orderNumber = page.locator('label.ng-star-inserted');
    }

    async getOrderNumber() {
        const orderNumber = await this.orderNumber.textContent();
        const trimmedOrderNumber = orderNumber.slice(2, -2);
        return trimmedOrderNumber.trim();
    }

    async navigateToOrderHistoryPage(){
        await this.orderHistryPageLink.click();
    }

}

module.exports = { OrderSucessPage }