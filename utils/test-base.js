const base = require('@playwright/test');

exports.customtest = base.test.extend(
    {

        testDataForOrder: {
            username: "itskuldeep86@gmail.com",
            password: "Password@123",
            productName: "ZARA COAT 3"
        },

    }
)