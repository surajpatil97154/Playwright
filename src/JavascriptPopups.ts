
import { chromium, expect } from "@playwright/test";

(async ()=>{
    let browser = await chromium.launch({headless:false,args:['--start-maximized']})
    let page = await browser.newPage({viewport:null}); 

    page.on("dialog", async dialog =>{
        console.log(dialog.message());
        dialog.accept("Suraj Patil") // to enter text in prompt type of dialog;
        console.log(dialog.type());
    })

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    // // await page.getByText('Click for JS Alert').click();
    await page.getByText('Click for JS Prompt').click();

    page.off("dialog", async dialog=>{  });
})();