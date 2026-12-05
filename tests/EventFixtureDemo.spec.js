const { expect } = require('@playwright/test');
const { customTest } = require('../utils/eventFixtures.js');

customTest("Verify Event Creation using Fixtures",
    async ({ authenticatedPage, createEvent }) => {

        // Step 1: Navigate to Events page
        await authenticatedPage.goto(
            "https://eventhub.rahulshettyacademy.com/events"
        );

        // Step 2: Print API response
        console.log("Created Event:", createEvent);

        // Get the event title from the API response
        const eventTitle = createEvent.data.title;

        // Verify the created event is visible
        await expect(
            authenticatedPage.getByText(eventTitle, { exact: true })
        ).toBeVisible();

    });