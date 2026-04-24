
import { chromium, expect } from "@playwright/test";

(async ()=>{
    let browser = await chromium.launch({headless:false,args:['--start-maximized']})
    let context = await browser.newContext({
       httpCredentials:{
            'username':'admin',
            'password':'admin'
       }
    })
    let page = await context.newPage();
    await page.goto('https://the-internet.herokuapp.com/basic_auth')
    // await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth')

})();