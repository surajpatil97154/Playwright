import { chromium } from "@playwright/test"

(async ()=>{
    let browser = await chromium.launch({headless:false,channel:'chrome'})
    let page =  await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let  isEnabled : boolean = await page.locator("input[value='Continue']").isEnabled();
    console.log(isEnabled);
    let isVisible = await page.locator("input[value='Continue']").isVisible();
    console.log(isVisible);
})();