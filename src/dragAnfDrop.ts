import { chromium, expect } from "@playwright/test";

(async ()=>{
    let browser = await chromium.launch({headless:false,args:['--start-maximized']})
    let page = await browser.newPage({viewport:null});
    await page.goto('https://jqueryui.com/resources/demos/droppable/default.html')
    let source =  page.locator('#draggable');
    let target =  page.locator('#droppable');
    await source.dragTo(target);
    await expect(target).toContainText('Dropped!')
})();