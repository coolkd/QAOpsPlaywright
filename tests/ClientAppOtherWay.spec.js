const {test, expect} = require('@playwright/test');
const { log } = require('node:console');


test('@Webst Client App login', async ({page})=>
    //js file -login js, DashBoardPage
{           const productName= 'ZARA COAT 3';
            const email = "anshika@gmail.com";
            const products = page.locator(".card-body");
            const orderId = "6a19f55d17ee3e78baa89e64";
         
            await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
            await page.getByPlaceholder("email@example.com").fill(email);
            await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
            await page.getByRole("button", {name: "Login"}).click();
            await page.waitForLoadState('networkidle');
            await page.locator(".card-body b").first().waitFor();
            await page.locator(".card-body").filter({hasText: "ZARA COAT 3"})
            .getByRole("button", {name: "Add to Cart"}).click();

            await page.getByRole("listitem").getByRole("button", {name: "Cart"}).click();
            await page.locator("div li").first().waitFor();
            await expect(page.getByText("ZARA COAT 3")).toBeVisible();

            await page.getByRole("button", {name:"Checkout"}).click();
            await page.getByPlaceholder("Select Country").pressSequentially("ind", {delay: 150});
            await page.getByRole("button", {name:"India"}).nth(1).click();
            await page.getByText("PLACE ORDER").click();
            await expect(page.getByText("Thankyou for the order.")).toBeVisible();
            await page.getByRole("button", {name: "ORDERS"}).click();

            console.log("Expected Order ID:", orderId);
            const orderIds = await page.locator("table tbody th").allTextContents();
            console.log("Orders:", orderIds);
            await page.getByRole("button", {name: "View"}).nth(3).click();
            //await expect(page.getByText(orderId)).toBeVisible();
            await page.waitForLoadState('networkidle');
            const expectedOrderId=await page.locator(".col-text").textContent();
            console.log(expectedOrderId);


            

        
});