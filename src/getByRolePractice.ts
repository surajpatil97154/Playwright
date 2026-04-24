import { chromium } from "@playwright/test"

(async () => {
    let browser = await chromium.launch({headless:false,channel:'chrome'})
    let page = await browser.newPage();
    // await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    // let title:string = await page.getByRole('heading',{name:'My Account'}).innerText();

    // console.log(title);

    // await page.goto("https://www.freshworks.com/");
    // let text = await page.getByRole("heading",{name:"Freshworks",level:1}).innerText();
    // console.log(text);



    //getByRole - Button 
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    page.getByRole('button',{name:'€ Euro'}).click();


})();
