import { chromium } from "@playwright/test";


(async ()=>{
    let browser = await chromium.launch({headless:false,args:['--start-maximized']})
    let page = await browser.newPage({viewport:null});
    await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable.html");
    // await page.locator(`tr:has(td:text('john.Smith'))`).locator(`td`).first().click();

    //select all checkbox on webtable

    // let chkBoxEle = await page.locator(`input[id*='ohrmList_chkSelectRecord']`).all();

    // for(let e of chkBoxEle){
    //     await e.click();
    // }

    //in web table user role having HR for that username only select check box and print the user name
   let chkBoxList =  await page.locator(`tr:has(span:text('HR'))`).locator("//input").all();
   for(let e of chkBoxList){
      await e.check();     
   }

})();