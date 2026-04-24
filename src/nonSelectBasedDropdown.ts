import { chromium } from "@playwright/test"


(async () =>{
 let browser =  await chromium.launch({headless: false, channel:'chrome',args:['--start-maximized']})
 let page = await browser.newPage({viewport:null})
 await page.goto('https://naveenautomationlabs.com/opencart/ui/dropdowns.html')
 await page.locator(`//div[@class='select-trigger']/span[text()='Choose your preferred programming language']`).click();
 await  page.getByText('Python').click();
 await page.locator(`//div[@class='select-trigger']/span[text()='Choose your preferred web framework']`).click();
 await page.getByText('Ruby on Rails').click();

 await page.locator(`//div[@class='select-trigger']/span[text()='Select your database preference']`).click();
 await page.getByText('Firebase Firestore').click();

 await page.locator(`//div[@class='select-trigger']/span[text()='Select deployment platform']`).click();
 await page.getByText('Firebase Hosting').click();

 await page.locator(`//div[@class='select-trigger']/span[text()='Choose your code editor/IDE']`).click();
 await page.getByText('Xcode').click();

 await page.locator(`//div[@class='select-trigger']/span[text()='Select your experience level']`).click();
 await page.getByText(`Expert (10+ years)`).click();


})();