const { expect } = require('@playwright/test');
class CartPage {

    constructor(page) {
        this.page = page;
        this.addedProduct = page.locator("div li");
        this.product = page.locator("h3");
        this.checkoutButton = page.locator("text=Checkout");

    }


    async verifyProduct(productName) {

        // Locate the expected product in the shopping cart
        const selectedProduct = this.product.filter({
            hasText: productName
        });

        // Verify that the product is visible within 10 seconds
        await expect(selectedProduct).toBeVisible({
            timeout: 10000
        });

        // Print confirmation after successful verification
        console.log("Product verified:", productName);
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }
}

module.exports = { CartPage };