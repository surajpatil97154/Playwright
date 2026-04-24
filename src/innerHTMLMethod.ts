import { chromium } from "@playwright/test";



(async () => {
    let browser = await chromium.launch({ headless: false,args:['--start-maximized'] });
    let page = await browser.newPage({viewport:null});
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    //   let titleHTML = await  page.getByRole('heading',{name:'Register Account'}).innerHTML();
    //   console.log(titleHTML);  //Register Account

    // let firstNameLabelHTML = await page.locator(`label[for='input-firstname']`).innerHTML();
    // console.log(firstNameLabelHTML);   //First Name

     let formHTML = await page.locator(`.form-horizontal`).innerHTML();
    console.log(formHTML); 
})();