import { chromium } from "@playwright/test"

(async ()=>{
    let browser = await chromium.launch({headless:false,channel:'chrome',args:['--start-maximized']});
    let page = await browser.newPage({viewport:null})
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    await page.getByText('right click me').first().click({button:"right"});
    let listEle  = await page.locator(`ul span`).allInnerTexts();
    console.log(listEle);
})();