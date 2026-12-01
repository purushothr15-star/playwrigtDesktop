class OrderHistryPage {
    constructor(page) {
        this.page = page;
        this.orderID = page.locator('div.-main');
    }

    async viewOrderedItem(product) {
        const orderPlaced = await this.page.locator('tbody tr th').filter({ hasText: product });
        const viewBtnOrder = await orderPlaced.locator('~ td button.btn-primary');
        await viewBtnOrder.click();
        await  this.orderID.waitFor({state:'visible', timeout:3000});
        const orderID = await this.orderID.textContent();
        return orderID;
    }
}

module.exports = { OrderHistryPage };


