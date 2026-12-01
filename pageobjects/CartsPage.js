class CartsPage {
    constructor(page) {
        this.page = page
        this.myCartLabel = page.getByText('My Cart');
    }
    async verifyProductInCartsPage(product) {
        const cartProd = this.page.locator('h3').filter({ hasText: product });
        if (await cartProd.textContent() === 'ZARA COAT 3') {
            console.log(`${product} added successfully to cart`);
        }
        else {
            console.log(`${product} is not added to cart`);
        }
    }

    async checkOut(product) {
        const zaraCard = await this.page.locator('.cart').filter({ hasText: product});
        await zaraCard.locator('+div button').click();
        await this.page.locator('.btnn.action__submit').waitFor({state:'visible', timeout:'10000'});
    }
}

module.exports = { CartsPage }