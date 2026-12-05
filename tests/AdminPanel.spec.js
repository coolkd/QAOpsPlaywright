import { test, expect } from '@playwright/test';

function futureDateValue(daysToAdd = 30) {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + daysToAdd);

  return {
    day: futureDate.getDate().toString(),
    month: (futureDate.getMonth() + 1).toString(),
    year: futureDate.getFullYear().toString()
  };
}

async function selectDate(page, day, month, year) {

  console.log("Count:",
    await page.locator("[id='event-date-&-time']").count());

console.log("Visible:",
    await page.locator("[id='event-date-&-time']").isVisible());

  //await page.locator(".react-calendar__navigation__label").click();
  //await page.locator(".react-calendar__navigation__label").click();

  //await page.getByText(year, { exact: true }).click();

  //await page.locator(".react-calendar__year-view__months__month").nth(Number(month) - 1).click();

  //await page.locator(`//abbr[text()='${day}']`).click();
}

async function login(page, email, password, eventTitle) {

  await page.goto("https://eventhub.rahulshettyacademy.com/login");

  await page.locator("[name='email']").fill(email);
  await page.locator("[name='password']").fill(password);
  await page.locator(".login-submit-btn").click();
  await expect(page.getByText(email)).toBeVisible();
  await expect(page.getByText("Browse Events →")).toBeVisible();
  await page.getByRole('button', { name: /Admin/i }).click();
  await page.getByRole('navigation')
    .getByRole('link', { name: 'Manage Events' })
    .click();
  

  await page.locator("#event-title-input").fill(eventTitle);

  await page.getByPlaceholder("Describe the event…")
    .fill("This is a test event for Playwright automation testing.");

  await page.getByLabel("category").selectOption("Festival");

  await page.locator("#city").fill("Mumbai");

  await page.locator("#venue").fill("Galgotiya University");

  await page.locator("[id='price-($)']").fill("100");

  await page.locator("[id='total-seats']").fill("50");
  await page.locator("[id='event-date-&-time']").fill("2027-06-15T10:00");
  await page.locator("#add-event-btn").click();
  const toast = page.locator("[aria-live='polite']");
  await expect(toast).toBeVisible();
  console.log(await toast.innerHTML());

  await page.locator("#nav-events").click();
  await expect(page.locator("#event-card").getByText("Dilli Diwali Mela")).toBeVisible();
  await expect(page.locator("#event-card").nth(3).getByText(eventTitle)).toBeVisible();
  //await page.locator("#event-card").first().getByRole("link", { name: "View Details" }).click();

}

test('end to end booking', async ({ page }) => {

  const eventTitle = `Test Event ${Date.now()}`;

  const futureDate = futureDateValue(365);

  await login(
    page,
    'itskuldeep86@gmail.com',
    'Password@123',
    eventTitle
  );

  await selectDate(
    page,
    futureDate.day,
    futureDate.month,
    futureDate.year
  );

});