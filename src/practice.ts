import { chromium, expect } from "@playwright/test"
import { timeStamp } from "node:console";


(async ()=>{
    let browser =await chromium.launch({headless:false,channel:'chrome'})
    let page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register')
    await page.waitForLoadState('networkidle');
    let textHeader: string = await page.getByRole('heading',{name:'Register Account'}).innerText();
    expect(textHeader).toBe('Register Account');
    let random = Math.random().toString().substring(1,3);
    await page.getByRole('textbox',{name:'First Name'}).pressSequentially('Suraj'+random);
    await page.getByRole('textbox',{name:'Last Name'}).pressSequentially('Patil'+random);
    await page.getByRole('textbox',{name:'E-Mail'}).pressSequentially('Patil'+random+random+'@gmail.com');
    await page.getByRole('textbox',{name:'Telephone'}).pressSequentially('9878767654');
    // await page.getByRole('textbox',{name:'Password', exact: true}).pressSequentially("Suraj@123");
    // await page.getByRole('textbox',{name:'Password Confirm', exact: true}).pressSequentially("Suraj@123");
    await page.getByPlaceholder('Password',{exact:true}).pressSequentially("Suraj@123");
    await page.getByPlaceholder('Password Confirm',{exact:true}).pressSequentially("Suraj@123");
    await page.getByRole('radio',{name:'Yes'}).check();
    await page.getByRole('checkbox').check();

})();