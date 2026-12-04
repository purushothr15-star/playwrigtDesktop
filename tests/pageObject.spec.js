const { expect } = require('@playwright/test');
const{test} = require('../custom-fixtures/fixtures')

const testData = require('../testData.json');


const globalProp = require('../globalProps.json')



test.skip('login', async ({ poManager }) => {
    
    await poManager.loginPage.login(globalProp.userID, globalProp.passowrd);
    await poManager.homePage.addToCart(testData.productName);
    await poManager.homePage.navigateToCartsPage();
    await poManager.cartsPage.verifyProductInCartsPage(testData.productName);
    await poManager.cartsPage.checkOut(testData.productName);
    await poManager.orderPage.fillOrderDeatils('202', 'purushoth', 'ind', 'india');
    await poManager.orderPage.placeOrder();
    const orderNumber = await poManager.orderSuccessPage.getOrderNumber();
    //console.log(orderNumber);
    await poManager.orderSuccessPage.navigateToOrderHistoryPage();
    const orderIdinOrderHisPage = await poManager.orderHistryPage.viewOrderedItem(orderNumber);
    //console.log(orderIdinOrderHisPage);
    await expect(orderIdinOrderHisPage).toContain(orderNumber);
    await poManager.page.pause();
})