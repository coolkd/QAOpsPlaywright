
const { defineConfig } = require('@playwright/test');
const { createAzurePlaywrightConfig, ServiceOS } = require('@azure/playwright');
const { DefaultAzureCredential } = require('@azure/identity');
const config = require('./playwright.config');

// Azure Playwright Workspace details
const workspaceId = 'b57df45d-a0a3-4851-bc7e-4af1d999db3c';

const serviceConfig = createAzurePlaywrightConfig(config, {
  exposeNetwork: '<loopback>',
  connectTimeout: 3 * 60 * 1000, // 3 minutes
  os: ServiceOS.LINUX,
  credential: new DefaultAzureCredential(),
});

module.exports = defineConfig(
  config,
  serviceConfig,
  {
    // Generate both local and Azure reports
    reporter: [
      ['html', { open: 'never' }],
      [
        '@azure/playwright/reporter',
        {
          // Explicitly identify the workspace for reporting
          workspaceId: workspaceId,
        },
      ],
    ],
  }
);
