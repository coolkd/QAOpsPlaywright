const { expect } = require('@playwright/test');
class DashboardPage {

    constructor(page) {

        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");

    }


    


async searchProductAddToCart(productName) {

    // Display available products
    const titles = await this.productsText.allTextContents();
    console.log("Available products:", titles);

    // Find the product card matching the requested product
    const product = this.products.filter({
        has: this.page.locator("b", {
            hasText: productName
        })
    });

    // Confirm the product card is visible
    await expect(product).toBeVisible({
        timeout: 10000
    });

    console.log("Product card found:", productName);

    // Locate the Add To Cart control using its displayed text
    // This matches the approach used in your original framework
    const addToCartButton = product.getByText("Add To Cart", {
        exact: false
    });

    // Confirm the control is visible before clicking
    await expect(addToCartButton).toBeVisible({
        timeout: 10000
    });

    // Click the Add To Cart control
    await addToCartButton.click({
        timeout: 10000
    });

    console.log("Clicked Add To Cart for:", productName);
}




    async navigateToCart() {
        await this.cart.click();
    }

}

module.exports = { DashboardPage };
