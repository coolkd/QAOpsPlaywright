const { expect } = require("@playwright/test");

class LoginPage {
    constructor(page) {
        this.page = page;

        // Login locators
        this.emailInput = page.locator("#email");
        this.passwordInput = page.locator("#password");
        this.loginButton = page.locator("button[type='submit']");

        // Browse Events
        this.browseEventsButton = page.getByRole("link", { name: "Browse Events →" });

        // Events page
        this.firstEventCard = page.locator('[data-testid="event-card"]').first();
        this.bookNowButton = this.firstEventCard.locator('[data-testid="book-now-btn"]');

        // Ticket booking page
        this.CustomerName = page.locator("#customerName");
        this.EMAIL = page.locator("#customer-email");
        this.PhoneNumber = page.locator("#phone");
        this.ConfirmBooking = page.locator("#confirm-booking");
        this.ViewMyBookings = page.getByText("View My Bookings");
        this.ViewDetails =page.getByRole("button", { name: "View Details" }).first();

        //CheckRefundEligibility
       this.refundEligibility = page.locator("#check-refund-btn");
       this.refundSpinner = page.locator("#refund-spinner");
       this.refundMessage = page.getByText(
        "Eligible for refund. Single-ticket bookings qualify for a full refund.");

        // Refund Result
       this.incrementButton = page.locator('button:has-text("+")');
       this.refundResult = page.locator("#refund-result");
        
       
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async loginAndGoToBooking(email, password) {
        await this.login(email, password);
        await this.page.waitForLoadState("networkidle");
        await this.browseEventsButton.click();
        await this.page.waitForURL("**/events");
    }

    async bookFirstEvent() {
        await this.bookNowButton.click();
    }

    async ticketBooking() {
        await this.CustomerName.fill("Kuldip Mishra");
        await this.EMAIL.fill("kuldip.mishra@example.com");
        await this.PhoneNumber.fill("1234567890");

        await this.ConfirmBooking.click();
        

        await this.ViewMyBookings.click();

        await expect(this.page).toHaveURL(/.*bookings/);
        await this.page.waitForLoadState("networkidle");

        await this.ViewDetails.click();
    }
    async checkRefundEligibility() {
    await this.refundEligibility.click();

    // Spinner appears immediately
    await this.refundSpinner.waitFor({
        state: "visible",
        timeout: 2000
    });

    // Spinner disappears within 6 seconds
    await this.refundSpinner.waitFor({
        state: "hidden",
        timeout: 6000
    });

    // Validate success message
    await expect(this.refundResult).toBeVisible();
    await expect(this.refundResult).toContainText("Eligible for refund");
    await expect(this.refundResult).toContainText(
    "Single-ticket bookings qualify for a full refund"
    
    );

    console.log("Refund eligibility validation successful.");
}

async increaseTicketQuantityToThree() {
    await this.incrementButton.click();
    await this.incrementButton.click();
}

async validateGroupRefundNotEligible() {
    await this.refundEligibility.click();

    await this.refundSpinner.waitFor({
        state: "visible",
        timeout: 2000
    });

    await this.refundSpinner.waitFor({
        state: "hidden",
        timeout: 6000
    });

    await expect(this.refundResult).toBeVisible();

    await expect(this.refundResult).toContainText("Not eligible for refund");

    await expect(this.refundResult).toContainText(
        "Group bookings (3 tickets) are non-refundable"
    );

    console.log("Group booking refund validation successful.");
}
}
module.exports = { LoginPage };