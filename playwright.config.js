// @ts-check
const { defineConfig, devices } =require ('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = defineConfig({

  testDir: './tests',
  timeout: 30*1000,
   retries:1,
  expect: {
    timeout: 5000,
  },

  reporter : 'html',

use:{
  browserName : 'chromium',
  headless : true,
  screenshot : 'on',
  trace : 'on', //off, on
  

},
  
    

});

module.exports = config

