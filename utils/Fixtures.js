
const base = require('@playwright/test');
const { APIUtils } = require("./APiUtils.js");
const { request } = require('@playwright/test');

const loginPayload = { userEmail: 'itskuldeep86@gmail.com', userPassword: 'Password@123' };
const orderPayload = {
    orders: [{
        country: "Cuba",
        productOrderedId: "6960ea76c941646b7a8b3dd5"
    }]
};

exports.customTest = base.test.extend({

    authenticatedPage: async ({ page }, use) => {
        const context = await page.context();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill("itskuldeep86@gmail.com");
        await page.locator("#userPassword").fill("Password@123");
        await page.locator("#login").click();
        await page.waitForLoadState('networkidle');

        await use(page);
        await context.close();
    },



    createOrder: async ({ }, use) => {
        const apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayload);
        const response = await apiUtils.createOrder(orderPayload);
        await use(response);
        await apiContext.dispose();
    },
    testDataForOrder: async ({ }, use) => {

        const testData = {
            productName: "ADIDAS ORIGINAL",
        };
        await use(testData);
    }
});

