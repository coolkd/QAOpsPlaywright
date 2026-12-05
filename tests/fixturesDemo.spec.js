const { test, expect, request } = require('@playwright/test');

const { customTest } = require("../utils/Fixtures.js");

customTest("Fixtures Demo", async ({authenticatedPage, createOrder, testDataForOrder}) => {

    await authenticatedPage.goto("https://rahulshettyacademy.com/client/");
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);
    //Login to appliaction/Create order and verify if the order is created from the history page.



});


