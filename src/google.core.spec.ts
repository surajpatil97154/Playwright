// import { chromium, type Browser } from "@playwright/test";

import { chromium, firefox, webkit, Browser,Page, expect } from "@playwright/test";


(async()=>{
    // let browser:Browser = await chromium.launch({headless:false})
    // let browser:Browser = await webkit.launch({headless:false})
    let browser:Browser = await chromium.launch({headless:false,channel:"chromium"});  //channel:"chrome",msedge,
    let page: Page = await browser.newPage();
    await page.goto("https://www.google.com");
    
    let title:String = await page.title()
    console.log("page titel is :"+title);
    // expect(title,"test");

    let url:String =page.url();
    console.log("url : "+url);

    // page.locator("#APjFqb").fill("Google")

    page.close();

})();