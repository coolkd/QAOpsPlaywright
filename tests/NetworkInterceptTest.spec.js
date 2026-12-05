const { test, expect, request } = require("@playwright/test");
const { APIUtils } = require("../utils/APiUtils");

const loginPayload = {
  userEmail: "itskuldeep86@gmail.com",
  userPassword: "Password@123",
};

const orderPayload = {
  orders: [
    {
      country: "Cuba",
      productOrderedId: "6960ea76c941646b7a8b3dd5",
    },
  ],
};

const fakePayloadOrders = {
  data: [],
  message: "No Orders",
};

let response;

test.beforeAll(async () => {
  const apiContext = await request.newContext();

  try {
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);
  } finally {
    await apiContext.dispose();
  }
});

test("Show no orders", async ({ page }) => {
  await page.addInitScript(token => {
    window.localStorage.setItem("token", token);
  }, response.token);

  const ordersUrl = "**/api/ecom/order/get-orders-for-customer/*";

  await page.route(ordersUrl, async route => {
    const apiResponse = await route.fetch();

    console.log("Original API response:", await apiResponse.json());

    await route.fulfill({
      response: apiResponse,
      body: JSON.stringify(fakePayloadOrders),
    });
  });

  await page.goto("https://rahulshettyacademy.com/client/");

  const responsePromise = page.waitForResponse(ordersUrl);

  await page.locator("button[routerlink*='myorders']").click();

  const receivedResponse = await responsePromise;
  const receivedBody = await receivedResponse.json();

  console.log("Response received by browser:", receivedBody);
  console.log("Response message:", receivedBody.message);

  expect(receivedBody.message).toBe("No Orders");
  expect(receivedBody.data).toEqual([]);
});