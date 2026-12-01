const { LoginPage } = require('./LoginPage');
const { HomePage } = require('./HomePage');
const { CartsPage } = require('./CartsPage');
const { OrderPage } = require('./OrderPage');
const { OrderSucessPage } = require('./OrderSucessPage');
const { OrderHistryPage } = require('./OrderHistryPage');

class POManager {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.homePage = new HomePage(page);
        this.cartsPage = new CartsPage(page);
        this.orderPage = new OrderPage(page);
        this.orderSuccessPage = new OrderSucessPage(page);
        this.orderHistryPage = new OrderHistryPage(page);
    }
}

module.exports = { POManager }