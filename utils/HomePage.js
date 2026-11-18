

class HomePage {
    constructor(page) {
        this.page = page;
        this.successToast = page.locator('.toast-success');
        this.cartIcon = page.locator(`[routerlink*='cart']`);
    }

    async addToCart(product) {
        const prods = await this.page.locator('div.card-body');
        const prodCount = await prods.count();
        for (let i = 0; i < prodCount; i++) {
            const currProdText = await prods.nth(i).locator('b').textContent();
            if (currProdText.includes(product.trim())) {
                await prods.nth(i).getByText(' Add To Cart').click();
                await this.successToast.waitFor({state: 'visible', timeout: 10000});
                break;
            }
        }
    }

    async navigateToCartsPage(){
        await this.cartIcon.click();
        await this.page.getByText('My Cart').waitFor({state:'visible', timeout: 10000});
    }
}

module.exports = { HomePage }