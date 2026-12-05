
const { expect } = require('@playwright/test');

class OrderPage {

    constructor(page) {

        this.page = page;

        // Order confirmation page
        this.confirmationMessage = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");

        // My Orders page
        this.myOrders = page.locator(".fa.fa-handshake-o");
        this.ordersTable = page.locator("tbody");
        this.rows = page.locator("tbody tr");

        // Order details page
        this.orderIdDetails = page.locator(".col-text");
    }

    async getOrderId() {

        await expect(this.confirmationMessage)
            .toHaveText(" Thankyou for the order. ");

        const orderId = await this.orderId.textContent();

        console.log("Created Order ID:", orderId);

        return orderId.trim();
    }

    async navigateToOrders() {

        await this.myOrders.click();
        await this.ordersTable.waitFor();
    }

    async searchAndOpenOrder(orderId) {

        const count = await this.rows.count();

        for (let i = 0; i < count; i++) {

            const rowOrderId = await this.rows.nth(i)
                .locator("th").textContent();

            if (orderId.includes(rowOrderId.trim())) {

                await this.rows.nth(i)
                    .locator("button").first().click();

                return;
            }
        }

        throw new Error(`Order not found: ${orderId}`);
    }

    async verifyOrderId(orderId) {

        const orderIdDetails = await this.orderIdDetails.textContent();

        expect(orderId).toContain(orderIdDetails.trim());
    }
}

module.exports = { OrderPage };
