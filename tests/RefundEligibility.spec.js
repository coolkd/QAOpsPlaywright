const { test, expect } = require("@playwright/test");

const TestData = require("./pages/utils/TestData");
const { LoginPage } = require("./pages/LoginPage");

test("Single ticket booking is eligible for refund", async ({ page }) => {

    await page.goto(TestData.BASE_URL);

    const loginPage = new LoginPage(page);

    await loginPage.loginAndGoToBooking(TestData.EMAIL, TestData.PASSWORD);

    await loginPage.bookFirstEvent();
    await expect(page).toHaveURL(/.*events\/\d+/);

    const eventTitle = await page.locator("h1").textContent();
    console.log("Event Title:", eventTitle);

    await loginPage.ticketBooking();

    const bookingId = page.locator('[data-testid="booking-id"]').first();
    await expect(bookingId).toBeVisible();

    const bookingIdText = await bookingId.textContent();
    expect(bookingIdText.trim()).toMatch(/^#\d+$/);

    console.log("Booking ID:", bookingIdText);

    const bookingRef = await page.locator(".font-mono.font-bold").first().textContent();
    console.log("Booking Ref:", bookingRef);

    const bookingFirstChar = bookingRef.trim().charAt(0).toUpperCase();
    const eventFirstChar = eventTitle.trim().charAt(0).toUpperCase();

    expect(bookingFirstChar).toBe(eventFirstChar);

    console.log(`Validation Passed: ${bookingFirstChar} = ${eventFirstChar}`);

    await loginPage.checkRefundEligibility();
});


test("Group ticket booking is NOT eligible for refund", async ({ page }) => {

    await page.goto(TestData.BASE_URL);

    const loginPage = new LoginPage(page);

    await loginPage.loginAndGoToBooking(TestData.EMAIL, TestData.PASSWORD);

    await loginPage.bookFirstEvent();
    await expect(page).toHaveURL(/.*events\/\d+/);

    await loginPage.increaseTicketQuantityToThree();

    const eventTitle = await page.locator("h1").textContent();
    console.log("Event Title:", eventTitle);

    await loginPage.ticketBooking();

    const bookingId = page.locator('[data-testid="booking-id"]').first();
    await expect(bookingId).toBeVisible();

    const bookingIdText = await bookingId.textContent();
    expect(bookingIdText.trim()).toMatch(/^#\d+$/);

    console.log("Booking ID:", bookingIdText);

    const bookingRef = await page.locator(".font-mono.font-bold").first().textContent();
    console.log("Booking Ref:", bookingRef);

    const bookingFirstChar = bookingRef.trim().charAt(0).toUpperCase();
    const eventFirstChar = eventTitle.trim().charAt(0).toUpperCase();

    expect(bookingFirstChar).toBe(eventFirstChar);

    await loginPage.validateGroupRefundNotEligible();

    
});