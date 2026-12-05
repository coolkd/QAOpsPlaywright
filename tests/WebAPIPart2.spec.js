const { test } = require("@playwright/test");

const email = "itskuldeep86@gmail.com";
let webContext;

test.beforeAll(async ({ browser }) => {

    // First instance: Login normally
    const loginContext = await browser.newContext();
    const loginPage = await loginContext.newPage();

    await loginPage.goto("https://rahulshettyacademy.com/client/");

    await loginPage.locator("#userEmail").fill(email);
    await loginPage.locator("#userPassword").fill("Password@123");
    await loginPage.locator("#login").click();

    await loginPage.waitForLoadState("networkidle");

    // Save authenticated state into JSON file
    await loginContext.storageState({
        path: "state.json"
    });

    await loginContext.close();

    // Second instance: load saved authentication state
    webContext = await browser.newContext({
        storageState: "state.json"
    });
});


test("Bypass login using JSON state", async () => {

    const page = await webContext.newPage();


    await page.goto("https://rahulshettyacademy.com/client/");



    await page.locator(".card-body b").first().waitFor();
    await page.locator("button[routerlink*='myorders']").click();


    console.log("Login bypassed successfully");

    const titles = await page.locator(".card-body b").allTextContents();

    console.log(titles);
});


test("Second test print title of the page", async () => {

    const page = await webContext.newPage();

    await page.goto("https://rahulshettyacademy.com/client/");

    const titles = await page.locator(".card-body b").allTextContents();

    console.log(titles);
});


test.afterAll(async () => {

   // await webContext.close();

});