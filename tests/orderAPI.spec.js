const { test, expect, request } = require("@playwright/test");
const { APIUtils } = require("../utils/APiUtils");
const loginPayload = { userEmail: "itskuldeep86@gmail.com", userPassword: "Password@123" }
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5" }] }
let response;

test.beforeAll(async () => {
    //Login APi
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
   response =  await apiUtils.createOrder(orderPayload);


    // Create order API
    

});




test('Place the order', async ({ page }) =>
//js file -login js, DashBoardPage
{

    page.addInitScript(value => {

        window.localStorage.setItem('token', value);

    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").first().waitFor();
    const rows = page.locator("tbody tr");


    for (let i = 0; i < await rows.count(); i++) {

        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (response.orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderDetails = await page.locator(".col-text").textContent();
    await page.pause();
    expect(response.orderId.includes(orderDetails)).toBeTruthy();

   
});