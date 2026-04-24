import { chromium } from "@playwright/test"

(async () => {
    let browser = await chromium.launch({ headless: false, args: ['--start-maximized'] })
    let page = await browser.newPage({ viewport: null })
    // await page.goto('https://www.flipkart.com/');
    // await page.locator('input[name="q"]').first().fill("macbook")
    // await page.locator(`button[title="Search for Products, Brands and More"] svg`).first().click(''''
    // );
    // console.log("clicked");

    await page.goto('https://petdiseasealerts.org/forecast-map', { waitUntil: "load" });
    await page.waitForTimeout(10000)
    let frame = page.frameLocator(`iframe[id*='map-instance']`)
    //    let states =  await frame.locator(`//*[name()='svg' and contains(@id,'map-svg')]//*[name()="g" and @id="regions"]/*[name()="g"]`).all();
    let states = await frame.locator(`//*[local-name()='svg']//*[local-name()="g" and @id="regions"]/*[local-name()="g"]`).all();
    console.log("total states :" + states.length);
    for (let e of states) {
        // await e.hover(); 
       let box = await  e.boundingBox();
       if(box){
        await page.mouse.move(box.x+box.width/2,box.y+box.height/2)
       }
       
       await page.waitForTimeout(1000)
       console.log(await e.getAttribute("id"));
       
    }


})();