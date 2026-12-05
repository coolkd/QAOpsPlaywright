
import { expect, type Locator, type Page } from '@playwright/test';

export class OrderPage {

    page: Page;
    confirmationMessage: Locator;
    orderId: Locator;
    myOrders: Locator;
    ordersTable: Locator;
    rows: Locator;
    orderIdDetails: Locator;

    constructor(page: Page) {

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

    async getOrderId(): Promise<string> {

        // Verify successful order confirmation
        await expect(this.confirmationMessage)
            .toHaveText(" Thankyou for the order. ");

        // textContent() returns string | null
        const orderId: string | null = await this.orderId.textContent();

        // Check that Order ID is available
        if (!orderId) {
            throw new Error("Order ID not found on confirmation page");
        }

        // Remove surrounding | characters and extra spaces
        const cleanOrderId: string = orderId.replace(/\|/g, "").trim();

        console.log("Created Order ID:", cleanOrderId);

        return cleanOrderId;
    }

    async navigateToOrders(): Promise<void> {

        // Navigate to My Orders page
        await this.myOrders.click();

        // Wait until the orders table is visible
        await this.ordersTable.waitFor({ state: 'visible' });
    }

    async searchAndOpenOrder(orderId: string): Promise<void> {

        // Get the number of rows in the orders table
        const count: number = await this.rows.count();

        for (let i = 0; i < count; i++) {

            // Read the Order ID from the current row
            const rowOrderId: string | null = await this.rows
                .nth(i)
                .locator("th")
                .textContent();

            // Skip rows without an Order ID
            if (!rowOrderId) {
                continue;
            }

            // Compare the order IDs
            if (orderId === rowOrderId.trim()) {

                // Open the matching order details
                await this.rows.nth(i)
                    .locator("button")
                    .first()
                    .click();

                return;
            }
        }

        // Fail if the expected order is not found
        throw new Error(`Order not found: ${orderId}`);
    }

    async verifyOrderId(orderId: string): Promise<void> {

        // Read Order ID from the order details page
        const orderIdDetails: string | null =
            await this.orderIdDetails.textContent();

        // Ensure the Order ID exists
        if (!orderIdDetails) {
            throw new Error("Order ID not found on order details page");
        }

        // Verify that both Order IDs match
        expect(orderIdDetails.trim()).toBe(orderId);
    }
}
