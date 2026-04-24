import { chromium } from "@playwright/test"

(async ()=>{
    let browser = await chromium.launch({headless:false,args:['--start-maximized']})
    let page = await browser.newPage({viewport:null});
    // await page.goto("https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/",{timeout:40000});
    // await page.getByTitle(`Vehicle-Registration-Forms-and-Examples`).click();
    // await page.frameLocator(`//div[@id='formTemplateContainer']/iframe`).locator(`label[id *= 'q1_label']+input`).fill('test');


    await page.goto("https://www.londonfreelance.org/courses/frames/",{timeout:40000});
    let allFrame = await page.locator(`//frame`).all();

    for(let frame of  allFrame){
        console.log(await frame.getAttribute('name'));
    }

})();