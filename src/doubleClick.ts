
import { chromium, expect } from "@playwright/test";

(async ()=>{
    let browser = await chromium.launch({headless:false,args:['--start-maximized']})
    let page = await browser.newPage({viewport:null});
    await page.goto('https://api.jquery.com/dblClick/')
    //double click method 1
    // await page.frameLocator('//iframe').locator(`//span[text()='Double click the block']/preceding-sibling::div`).dblclick();

    //double click method 2
    await page.frameLocator('//iframe').locator(`//span[text()='Double click the block']/preceding-sibling::div`).click({clickCount:2});

})();