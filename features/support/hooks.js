
const { Before, After, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { POManager } = require('../../pageobjects/POManager');

// Runs before each Cucumber scenario
Before(async function () {

    // Launch Chromium in visible mode
    this.browser = await chromium.launch({
        headless: false,
        slowMo: 500
    });

    // Create an isolated browser context
    this.context = await this.browser.newContext({
        viewport: { width: 1366, height: 768 }
    });

    // Open a new browser page
    this.page = await this.context.newPage();

    // Initialize Page Object Manager
    this.poManager = new POManager(this.page);

    console.log("Browser launched successfully");
});

BeforeStep(function () {




});


AfterStep(async function ({ result }) {

    if (result.status == Status.FAILED) {
        await this.page.screenshot({path : 'screenshot1.png'});
    }


});

// Runs after each Cucumber scenario
After(async function () {

    // Close the browser context
    if (this.context) {
        await this.context.close();
    }

    // Close the browser
    if (this.browser) {
        await this.browser.close();
    }

    console.log("Browser closed successfully");
});
