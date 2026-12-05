
const { test: baseTest, expect } = require('@playwright/test');
const BASE_URL = "https://eventhub.rahulshettyacademy.com";

const eventPayload = {
    title: "FixtureAPI",
    description: "Event created using Playwright custom fixture",
    category: "Conference",
    city: "Thane",
    venue: "DY Patil Stadium",
    eventDate: "2029-01-01T03:40:00.000Z",
    price: 2100,
    totalSeats: 211
};
const customTest = baseTest.extend({

    // Fixture 1: Login through UI
    authenticatedPage: async ({ page }, use) => {

        await page.goto(`${BASE_URL}/login`);

        await page.getByLabel("Email").fill(
            process.env.EVENTHUB_EMAIL
        );

        await page.getByLabel("Password").fill(
            process.env.EVENTHUB_PASSWORD
        );

        await page.getByRole("button", { name: "Sign In" }).click();

        await page.waitForURL(url => !url.pathname.startsWith('/login'));

        await use(page);
    },

    // Fixture 2: Create event through API
    createEvent: async ({ request }, use) => {

        // Step 1: Login API
        const loginRes = await request.post(
            "https://api.eventhub.rahulshettyacademy.com/api/auth/login",
            {
                data: {
                    email: process.env.EVENTHUB_EMAIL,
                    password: process.env.EVENTHUB_PASSWORD
                }
            }
        );

        expect(loginRes.ok()).toBeTruthy();

        const loginJson = await loginRes.json();
        const token = loginJson.token;

        // Step 2: Create Event API
        const eventRes = await request.post(
            "https://api.eventhub.rahulshettyacademy.com/api/events",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                data: eventPayload
            }
        );

        expect(eventRes.ok()).toBeTruthy();

        const eventJson = await eventRes.json();

        console.log("Created Event:", eventJson);

        // Step 3: Pass event response to test
        await use(eventJson);
    }

});

module.exports = { customTest };
