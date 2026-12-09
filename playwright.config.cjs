const {defineConfig} = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests/browser',
  testMatch: '**/*.spec.cjs',
  timeout: 120000,
  use: {browserName:'chromium', channel:process.env.CI ? undefined : 'chrome', viewport:{width:390, height:844}}
});
