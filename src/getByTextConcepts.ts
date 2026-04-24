import { chromium } from "@playwright/test"


(async ()=>{
    let browser =await  chromium.launch({headless:false,channel:'chrome'})
    let page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    // 1.using getByText() 

    // await page.getByText('Register Account',{exact:true}).highlight();
    // await page.getByText('Privacy Policy',{exact: true}).nth(0).click();

    //2. using hasText Property

    // await page.locator('legend',{hasText:'Your Personal Details'}).highlight();

    //3. using text() method

    await page.locator('legend:text("Your Personal Details")').highlight();

})();