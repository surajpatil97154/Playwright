import { chromium } from "playwright"

(async () => {
    let browser = await chromium.launch({ headless: false })
    let page = await browser.newPage();
    await page.goto('https://orangehrm.com/contact-sales')
    let contactSaleBtn = page.getByRole('button', { name: 'Contact Sales' }).first();
    let bgColor = await contactSaleBtn.evaluate(ele =>{
        return getComputedStyle(ele).background
    })

    console.log("bgColor : " + bgColor);
    let color = await contactSaleBtn.evaluate(ele =>{
        return getComputedStyle(ele).color;
    })

    console.log("color : "+color);

})();