import { chromium } from "@playwright/test"

(async () => {

    let browser = await chromium.launch({ headless: false, channel: 'chrome' })
    let page = await browser.newPage();

    //1. use case 1
    //    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    //    await page.locator(`footer a`).filter({hasText:'Privacy Policy',visible: true}).click();


    //2. use case 2

    // await page.goto('https://www.google.com/');
    // await page.locator(`[name='q']`).fill('selenium testing');
    // page.locator(`ul[role='listbox'] div[role='option']`).filter({ hasText: 'jobs', visible: true }).click();

    //3. usecase 3
    await page.goto('https://www.amazon.in/');
    await page.locator(`#twotabsearchtextbox`).fill('macbook');
    page.locator(`div[role='dialog'] div[aria-label *='macbook']`).filter({ hasText: 'm5 13+ inch', visible: true }).click();

})();