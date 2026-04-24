import { chromium } from "@playwright/test"

(async ()=>{
  let browser = await  chromium.launch({headless:false,channel:'chrome',args:['--start-maximized']})
  let page = await browser.newPage({viewport:null})
  await page.goto('https://www.spicejet.com/')
  await page.locator(`//div[text()='Add-ons']`).hover();
  await page.locator(`//div[text()='Indian Armed Forces Personnel']`).click();
})();