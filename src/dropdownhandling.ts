import { chromium, expect } from "@playwright/test";

(async ()=>{
    let browser = await chromium.launch({headless:false,args:['--start-maximized']})
    let page = await browser.newPage({viewport:null});
    await page.goto("https://orangehrm.com/contact-sales",{timeout:40000});

    //1.select by value 
    console.log('select by value and validate ');
    let countryDrpDown =  page.locator('select#Form_getForm_Country');
    await countryDrpDown.selectOption('American Samoa');
    await expect(countryDrpDown).toHaveValue('American Samoa');

   
    //2. select by visible text and validate 
    console.log('select by visible text and validate ');
    let NoOfEmployeDrpDown =  page.locator('select#Form_getForm_NoOfEmployees');
    NoOfEmployeDrpDown.selectOption({label:'200 - 1,000'}); 
    let drpExpectedVal =await  NoOfEmployeDrpDown.inputValue();
    await expect(NoOfEmployeDrpDown).toHaveValue(drpExpectedVal);

    await page.waitForTimeout(5000);

    //3. select by index and validate 
     console.log('select by index and validate ');
    let NoOfEmployeDrpDownByIndex =  page.locator('select#Form_getForm_NoOfEmployees');
    NoOfEmployeDrpDownByIndex.selectOption({index:0}); 
    let drpExpectedValByINdex =await  NoOfEmployeDrpDown.inputValue();
    await expect(NoOfEmployeDrpDown).toHaveValue(drpExpectedValByINdex);



})();
