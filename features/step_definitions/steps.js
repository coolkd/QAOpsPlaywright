
const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

// Set the default timeout for each Cucumber step
setDefaultTimeout(30 * 1000);

// Step 1: Login to Ecommerce application
Given('a login to Ecommerce application with {string} and {string}',
    { timeout: 100 * 1000 },
    async function (username, password) {

        // Browser and POManager are initialized in hooks.js
        // Store username for checkout verification
        this.username = username;

        // Get LoginPage from POManager
        const loginPage = this.poManager.getLoginPage();

        // Navigate to login page and perform login
        await loginPage.landOnLoginPage();
        await loginPage.validLogin(username, password);
    }
);

// Step 2: Add product to cart
When('Add {string} to Cart', async function (productName) {

    // Get Dashboard Page Object
    this.dashboardPage = this.poManager.getDashboardPage();

    // Add the selected product
    await this.dashboardPage.searchProductAddToCart(productName);

    // Locate the cart badge
    const cartBadge = this.dashboardPage.page.locator(
        'button[routerlink="/dashboard/cart"] label'
    );

    // Verify the cart contains one item
    // Assumes the cart is initially empty
    await expect(cartBadge).toHaveText('1', {
        timeout: 10000
    });

    console.log("Cart count:", await cartBadge.textContent());

    // Navigate to the cart page
    await this.dashboardPage.navigateToCart();
});

// Step 3: Verify product in cart
Then('Verify {string} is displayed in the cart', async function (productName) {

    // Get CartPage from POManager
    const cartPage = this.poManager.getCartPage();

    // Print current page URL for debugging
    console.log("Current Page URL:", cartPage.page.url());

    // Verify selected product is visible in the cart
    await cartPage.verifyProduct(productName);

    // Proceed to checkout
    await cartPage.clickCheckout();
});

// Step 4: Enter checkout details and place order
When('Enter valid details and place the Order', async function () {

    // Get CheckoutPage from POManager
    const checkoutPage = this.poManager.getCheckoutPage();

    // Select card expiry date
    await checkoutPage.selectExpiryDate('09', '20');

    // Select delivery country
    await checkoutPage.selectCountry('India');

    // Verify the logged-in user's email
    await checkoutPage.verifyUserEmail(this.username);

    // Place the order
    await checkoutPage.placeOrder();
});

// Step 5: Verify order in order history
Then('Verify order is present in the Orderhistory',
    { timeout: 100 * 1000 },
    async function () {

        // Get OrderPage from POManager
        const orderPage = this.poManager.getOrderPage();

        // Capture the created Order ID
        const orderId = await orderPage.getOrderId();

        // Navigate to order history
        await orderPage.navigateToOrders();

        // Search for the created order
        await orderPage.searchAndOpenOrder(orderId);

        // Verify the Order ID matches
        await orderPage.verifyOrderId(orderId);
    }
);

Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {
    // Write code here that turns the phrase above into concrete actions
    const userName = this.page.locator("#username");
    const signIn = this.page.locator("#signInBtn");
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    //css, fill
    await userName.fill(username);
    await this.page.locator("[type='password']").fill(password);
    await signIn.click();
});

Then('Verify Error message is displayed', async function () {
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});

