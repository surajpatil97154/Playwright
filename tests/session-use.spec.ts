import { test, Page } from "@playwright/test";

// test.use({ storageState: 'auth/session.json' });
test('go to cart page without login', async ({ page }) => {
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart");

    await page.waitForTimeout(5000);

})

// test.use({storageState:'auth/saucedemo-session.json'})
test('use sausedemo app session', async ({page})=>{
    //use sausedemo app session
   await page.goto('https://www.saucedemo.com/inventory.html')
   await page.waitForTimeout(5000);

})
