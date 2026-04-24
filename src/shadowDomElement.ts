import { chromium } from "playwright";

(async () => {
    // console.log('starting browser')
    // let browser = await chromium.launch({ headless: false, args: ['--start-maximized'] })
    // let page = await browser.newPage({ viewport: null })

    // await page.goto("https://selectorshub.com/iframe-in-shadow-dom/")
    // await page.locator('#kils').fill("Suraj Patil")

    // console.log('done')
    // await browser.close()

    let browser = await chromium.launch({headless:false})
    let page = await browser.newPage();
    await page.goto("https://selectorshub.com/iframe-in-shadow-dom/")
    await page.locator(`#kils`).fill("Automation")

})();