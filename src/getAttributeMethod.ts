import { chromium } from "@playwright/test";


(async ()=>{
    let browser = await chromium.launch({headless : false , channel : 'chrome'})
    let page = await browser.newPage();

    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

    await page.locator("#input-firstname").fill('Suraj@gmail.com')
    
    // let atrr = await page.locator("#input-firstname").getAttribute('value');  // will not work 
   let attribute =  await page.locator("#input-firstname").inputValue();
    console.log(attribute);
})();