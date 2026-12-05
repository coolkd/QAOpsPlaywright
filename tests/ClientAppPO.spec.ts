import { test, expect, Locator, Page } from '@playwright/test';

import{customTest} from '../utils_ts/test-base';
import { POManager } from '../pageobjects_ts/POManager';

//const { CartPage } = require('../pageobjects_ts/CartPage');
//const { CheckoutPage } = require('../pageobjects_ts/CheckoutPage');
//const { OrderPage } = require('../pageobjects_ts/OrderPage');
//Json->String->js- object
const dataset = JSON.parse(JSON.stringify(require("../utils_ts/placeorderTestData.json")));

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

    customTest(`@Webst Client App login using Custom Fixture` , async ({ page, testDataForOrder }) => {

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


