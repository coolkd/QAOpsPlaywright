const { test, expect } = require('@playwright/test');

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL = "https://api.eventhub.rahulshettyacademy.com/api";

const USER_KID = {
    email: "kidobo9317@jysnk.com",
    password: process.env.KID_PASSWORD
};

const USER_ITS = {
    email: "itskuldeep86@gmail.com",
    password: process.env.ITS_PASSWORD
};

async function loginAs(page, user) {

    await page.goto(`${BASE_URL}/login`);

    await page.getByLabel("Email").fill(user.email);
    await page.getByLabel("Password").fill(user.password);

    await page.getByRole("button", { name: "Sign In" }).click();

    await expect(page).not.toHaveURL(/\/login\/?$/);
}

test("Cross-User Booking Access Denied", async ({ page, request }) => {

    // Step 1: Login as User A through API
    const loginRes = await request.post(`${API_URL}/auth/login`, {
        data: USER_KID
    });

    

    // Verify successful login
    expect(loginRes.ok()).toBeTruthy();

    // Extract authentication token
    const loginResponseJson = await loginRes.json();
    const token = loginResponseJson.token;

    expect(token).toBeTruthy();

    // Step 2: Fetch available events
    const eventsRes = await request.get(`${API_URL}/events`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    // Validate API response
    expect(eventsRes.ok()).toBeTruthy();

    // Extract Event ID
    const eventsResponseJson = await eventsRes.json();
    const eventId = eventsResponseJson.data[0].id;

    console.log("Event ID:", eventId);

    // Step 3: Create booking as User A
const bookingRes = await request.post(`${API_URL}/bookings`, {
    headers: {
        Authorization: `Bearer ${token}`
    },
    data: {
        eventId: eventId,
        customerName: "KID User",
        customerEmail: USER_KID.email,  
        customerPhone: "9876543210",
        quantity: 1
    }
});

// Validate booking creation
expect(bookingRes.ok()).toBeTruthy();

// Extract Booking ID
const bookingResponseJson = await bookingRes.json();
const kidBookingId = bookingResponseJson.data.id;
console.log("Booking ID:", kidBookingId);

// Step 4: Login as User B through UI
await loginAs(page, USER_ITS);

// Step 5: Navigate to User A's booking as User B
await page.goto(`${BASE_URL}/bookings/${kidBookingId}`, {
    waitUntil: 'networkidle'
});

// Step 6: Verify Access Denied
await expect(page.getByText("Access Denied")).toBeVisible();

await expect(
    page.getByText("You are not authorized to view this booking")
).toBeVisible();

});