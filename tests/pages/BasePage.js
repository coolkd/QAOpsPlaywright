import { expect } from "@playwright/test";
export class BasePage {
async verifyVisible(locator) {

    await expect(locator).toBeVisible();

}
}

