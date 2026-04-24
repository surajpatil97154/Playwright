import { chromium } from "playwright";


(async () => {

    let browser = await chromium.launch({ headless: false })
    let page = await browser.newPage();
    await page.goto(`https://naveenautomationlabs.com/opencart/index.php?route=account/register`)
    let content = await page.evaluate(() => {
        return window.getComputedStyle(document.querySelector("label[for='input-firstname']")!, '::before').getPropertyValue('content')
    
    });
    console.log("content : " + content);

   let color = await page.evaluate(()=>{
        return window.getComputedStyle(document.querySelector(`label[for='input-firstname']`)!,'::before').getPropertyValue('color')
    })

    console.log("color : "+color);
})();
