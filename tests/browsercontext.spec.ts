import { test, expect, Browser, BrowserContext, chromium, Page } from "@playwright/test";


test('check page title',async ()=>{
    let browser: Browser = await chromium.launch({headless:false, channel:'chrome'});
    //create new inconito browser context
    let context1 : BrowserContext = await browser.newContext();
    let context2 : BrowserContext = await browser.newContext();

    let page1 : Page = await context1.newPage();
    let page2: Page = await context2.newPage();

    await page1.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await page1.locator("#input-email").fill("test121@gmail.com");
    await page1.locator("#input-password").fill("test@123");
    await page1.locator("input[value='Login']").click();
    await page1.waitForURL("https://naveenautomationlabs.com/opencart/index.php?route=account/account");

    await page1.waitForTimeout(5000);

    await page2.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await page2.waitForTimeout(5000);

    context1.close();
    context2.close();   
    browser.close();
    



})