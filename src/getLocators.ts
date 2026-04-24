import { type Browser, chromium, type Page } from "@playwright/test"



(async ()=> {
    let browser: Browser = await chromium.launch({headless:false,channel:"chrome"})
   let page : Page = await  browser.newPage();
//    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
//getByAltText Method
//    await page.getByAltText("naveenopencart").click(); 
//getByTitle Method
//    await page.getByTitle("naveenopencart").click();


//getByTestId Method attribute - data-testid
page.goto("https://naveenautomationlabs.com/opencart/ui/data-testid-page.html");
page.getByTestId("username-input").fill("Suraj@gmail.com")
page.getByTestId("email-input").fill("test@gmail.com");





})();