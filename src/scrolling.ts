import { chromium } from "playwright"


(async ()=>{

       let browser = await chromium.launch({headless:false,})
       let page = await browser.newPage();
       await page.goto("https://orangehrm.com/contact-sales");

            //1. scroll into view
    //    page.locator(`a[href *='hc/en-us']`).first().scrollIntoViewIfNeeded();  
        //   page.locator(`a[href *='hc/en-us']`).first().click();    
          
          //2. scroll down by some pixels
        //  await page.evaluate(()=> window.scrollBy(0,1000))
        //  await page.waitForTimeout(3000)
        //  await page.evaluate(()=> window.scrollBy(0,2000))

         //scroll down at bottm of page
         await page.evaluate(()=> window.scrollTo(0,document.body.scrollHeight))
        await page.waitForTimeout(3000)
         //scroll up at top of page
         await page.evaluate(()=>window.scrollTo(document.body.scrollHeight,0))


})();