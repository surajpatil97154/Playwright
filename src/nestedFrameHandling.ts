import { chromium } from "@playwright/test"

(async ()=>{
    let browser = await chromium.launch({headless:false,channel:'chrome',args:['--start-maximized']})
    let page = await browser.newPage({viewport:null});
    await page.goto('https://selectorshub.com/iframe-scenario/');
    let frame1 = page.frameLocator('#pact1').first();
    frame1.locator('#inp_val').fill('Test')

   let frame2 =  frame1.frameLocator('#pact2').first()
   frame2.locator('#jex').first().fill('Automation')

   frame2.frameLocator('#pact3').first().locator('#glaf').first().fill('playwright')

    
})();