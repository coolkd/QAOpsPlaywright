//const { expect } = require('@playwright/test');
import { test, expect, Locator, Page } from '@playwright/test';

export class CheckoutPage {

    page: Page;
    expiryMonth:Locator;
    expiryYear:Locator;
    countryInput:Locator;
    countryDropdown:Locator;
    userEmail:Locator;
    placeOrderButton:Locator;

    constructor(page:Page) {

        this.page = page;

        // Payment details
        this.expiryMonth = page.locator("(//select[@class='input ddl'])[1]");
        this.expiryYear = page.locator("(//select[@class='input ddl'])[2]");

        // Country selection
        this.countryInput = page.locator("[placeholder='Select Country']");
        this.countryDropdown = page.locator(".ta-results");

        this.userEmail = page.locator(".user__name [type='text']").first();
        this.placeOrderButton = page.locator(".action__submit");
    }

    async selectExpiryDate(month:any, year:any) {

        await this.expiryMonth.selectOption(month);
        await this.expiryYear.selectOption(year);
    }

    async selectCountry(countryName:string) {

        await this.countryInput.pressSequentially(
            countryName.substring(0, 3),
            { delay: 150 }
        );

        // Wait until the country dropdown appears
        await this.countryDropdown.waitFor({
            state: 'visible',
            timeout: 10000
        });

        // Select India from the suggestions
        await this.page.locator("(//button[@type='button'])[2]").click();

    }



    async verifyUserEmail(username:string) {
        await expect(this.userEmail).toHaveText(username);
    }




    async placeOrder() {

        await this.placeOrderButton.click();
    }
}

module.exports = { CheckoutPage };
