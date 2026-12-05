
const { test, expect } = require('@playwright/test');
const {customtest} = require("../utils/test-base");

const { POManager } = require('../pageobjects/POManager');
const { CartPage } = require('../pageobjects/CartPage');
const { CheckoutPage } = require('../pageobjects/CheckoutPage');
const { OrderPage } = require('../pageobjects/OrderPage');
//Json->String->js- object
const dataset = JSON.parse(JSON.stringify(require("../utils/placeorderTestData.json")));

for (const data of dataset) {
    test(`@Web Client App login for ${data.productName}`, async ({ page }) => {

        //POManager
        const poManager = new POManager(page);

        // Login Page
        const loginPage = poManager.getLoginPage();
        await loginPage.landOnLoginPage();
        await loginPage.validLogin(data.username, data.password);

        // Dashboard Page
        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddToCart(data.productName);
        await dashboardPage.navigateToCart();

        // Cart Page
        //const cartPage = new CartPage(page);
        const cartPage = poManager.getCartPage();
        await cartPage.verifyProduct(data.productName);
        await cartPage.clickCheckout();

        // Checkout Page
        //const checkoutPage = new CheckoutPage(page);
        const checkoutPage = poManager.getcheckOutPage();
        await checkoutPage.selectExpiryDate('09', '20');
        await checkoutPage.selectCountry('India');
        await checkoutPage.verifyUserEmail(data.username);
        await checkoutPage.placeOrder();

        // Order Page
        //const orderPage = new OrderPage(page);
        const orderPage = poManager.getOrderPage();
        const orderId = await orderPage.getOrderId();
        await orderPage.navigateToOrders();
        await orderPage.searchAndOpenOrder(orderId);
        await orderPage.verifyOrderId(orderId);

    });
}

    customtest(`@Webst Client App login using Custom Fixture` , async ({ page, testDataForOrder }) => {

        //POManager
        const poManager = new POManager(page);

        // Login Page
        const loginPage = poManager.getLoginPage();
        await loginPage.landOnLoginPage();
        await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);

        // Dashboard Page
        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddToCart(testDataForOrder.productName);
        await dashboardPage.navigateToCart();

        // Cart Page
        //const cartPage = new CartPage(page);
        const cartPage = poManager.getCartPage();
        await cartPage.verifyProduct(testDataForOrder.productName);
        await cartPage.clickCheckout();
});

//test file will trigger parallel
//individual test in the file will run in sequence


