import { test as baseTest } from '@playwright/test';

interface TestDataForOrder {
    username: string;
    password: string;
    productName: string;
};

export const customTest = baseTest.extend<{ testDataForOrder: TestDataForOrder }>(
    {

        testDataForOrder: {
            username: "itskuldeep86@gmail.com",
            password: "Password@123",
            productName: "ZARA COAT 3"
        },

    }
)