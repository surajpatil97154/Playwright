import { test , Page} from "@playwright/test";


test("storage session state",async ({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await page.locator("#input-email").fill("test121@gmail.com");
    await page.locator("#input-password").fill("test@123");
    await page.locator("input[value='Login']").click();
    await page.waitForURL("https://naveenautomationlabs.com/opencart/index.php?route=account/account");
    await page.context().storageState({path:'auth/session.json'});
})

test('login to saucedemo app and store session', async ({ page }) => {
    await page.goto("https://saucedemo.com/");    
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await page. waitForURL("https://www.saucedemo.com/inventory.html");

    page.context().storageState({path:"auth/saucedemo-session.json"})
    await page.waitForTimeout(5000);

});