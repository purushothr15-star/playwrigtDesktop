const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../utils/LoginPage');
const { HomePage } = require('../utils/HomePage');
const { CartsPage } = require('../utils/CartsPage');
const { OrderPage} =require('../utils/OrderPage');


const testData = require('../testData.json');


const globalProp = require('../globalProps.json')


let loginPage = null;
let homePage = null;
let cartsPage = null;
let orderPage = null;


test('login', async ({page}) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    cartsPage = new CartsPage(page); 
    orderPage = new OrderPage(page);
    await loginPage.login(globalProp.userID, globalProp.passowrd);
    await homePage.addToCart(testData.productName);
    await homePage.navigateToCartsPage();
    await cartsPage.verifyProductInCartsPage(testData.productName);
    await cartsPage.checkOut(testData.productName);
    await orderPage.fillOrderDeatils('202', 'purushoth', 'ind', 'india');
    await orderPage.placeOrder();
    await page.pause();
})