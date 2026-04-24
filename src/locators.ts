import { type Browser, chromium,type Locator, type Page } from "playwright/test"

(async () => {
    let browser: Browser = await chromium.launch({ headless: false, channel: 'chrome' })

    let page: Page = await browser.newPage();
    // await page.goto(`https://naveenautomationlabs.com/opencart/index.php?route=account/login`, { waitUntil: "load" });
    // await  page.locator(`#input-email`).fill(`suraj@gmail.com`);
    // await page.locator(`#input-password`).fill(`suraj@123`);
    // await page.locator(`input[value='Login']`).click();

    //2.
    // let email: Locator = page.locator("#input-email");
    // let password: Locator = page.locator(`#input-password`);
    // let login: Locator = page.locator(`input[value='Login']`);

    // await email.fill("suraj@gmail.com");
    // await password.fill("suraj@123")
    // await login.click();

    // let text : string | null = await page.getByText('My Account').textContent();
    // console.log(text);

    // page.close();


    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    await page.getByPlaceholder("First Name").fill("Suraj124@gmail.com");
    await page.getByPlaceholder("Last Name").fill("Suraj@123");
    await page.getByPlaceholder("Telephone").pressSequentially("9876765478",{delay:500})
    
    // await page.locator("#input-firstname").highlight();


    // browser.close();







    // await page.waitForURL("")

})();