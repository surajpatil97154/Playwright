import { type Browser, chromium, type Page } from "@playwright/test"


(async () => {
    let browser: Browser = await chromium.launch({ headless: false, channel: "chrome" });
    let page: Page = await browser.newPage();
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    await page.getByRole("textbox", { name: 'First Name' }).fill("Suraj@1231");
    await page.getByRole("textbox", { name: 'Last Name' }).fill("Patil");
    await page.getByRole("checkbox").click();
    await page.getByRole('button', {name:'Continue'}).click();
})();