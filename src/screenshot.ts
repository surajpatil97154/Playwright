import { chromium } from "playwright"

(async () => {

    let browser = await chromium.launch({ headless: false, })
    let page = await browser.newPage();
    await page.goto("https://orangehrm.com/contact-sales");
    //1 page screenshot
    await page.screenshot({
        path: 'first.jpg',
        fullPage: true,
        type:'jpeg'
    });

    await page.screenshot({path:'./screenshot/test.png'})

    //2.element screenshot

    await page.locator(`#get-pricing-btn`).screenshot({
        path: './screenshot/test2.jpag',
        type:"jpeg",
        quality:100
    })

})();