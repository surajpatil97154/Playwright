import { chromium } from "@playwright/test"

(async ()=>{

    let browser = await chromium.launch({headless:false,channel:'chrome',args:['--start-maximized']})
    let page = await browser.newPage({viewport:null})
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox',{name:'First Name'}).focus();
    await page.getByRole('textbox',{name:'First Name'}).pressSequentially("Suraj",{delay:200});
    await page.keyboard.press('Tab')
    await page.keyboard.type('Patil',{delay:200})
    await page.keyboard.press('Tab');
    await page.keyboard.type(getRandomEmaiId(),{delay:200});
    await page.keyboard.press('Tab');
    await page.keyboard.type('8987871128',{delay:200});
    await page.keyboard.press('Tab')
    await page.keyboard.type("Test@123",{delay:200})
    await page.keyboard.press('Tab');
    await page.keyboard.type('Test@123',{delay:200})
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Space')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')

    function getRandomEmaiId(): string {
        return 'opencart'+Date.now().toString()+'@mail.com';
    }

})();