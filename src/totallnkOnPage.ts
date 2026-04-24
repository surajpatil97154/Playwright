import { chromium } from "@playwright/test";

(async ()=>{
   let browser =  await chromium.launch({headless:false, channel:'chrome'})
   let page = await browser.newPage();
    await page.goto('https://www.flipkart.in/')
    let lnkText = await page.locator('a[href]').allInnerTexts();
    console.log(lnkText);
    for(let e of lnkText) {
        console.log(e);
    }

    let lnkTextEle = await page.locator('a[href]').all();

    for(let e of lnkTextEle) {
        console.log(e);
    }


})();