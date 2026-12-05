//const { expect } = require('@playwright/test');
import { test, expect, Locator, Page } from '@playwright/test';
export class CartPage {

    addedProduct: Locator;
    product: Locator;
    checkoutButton: Locator;
    page: Page;

    constructor(page: Page) {
        this.page = page;
        this.addedProduct = page.locator("div li");
        this.product = page.locator("h3");
        this.checkoutButton = page.locator("text=Checkout");

    }

    async verifyProduct(productName: string) {
        // Wait until the first cart product becomes visible
        await this.addedProduct.first().waitFor({ state: 'visible' });
        await expect(this.product.filter({ hasText: productName })).toBeVisible();
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }
}

module.exports = { CartPage };