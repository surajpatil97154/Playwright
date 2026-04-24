import { chromium } from "@playwright/test";


(async ()=>{
    let browser = await chromium.launch({headless:false,channel:'chrome',args:['--start-maximized']})
    let page= await browser.newPage({viewport:null})
    // await page.goto("https://the-internet.herokuapp.com/upload");
    // await page.locator('#file-upload').setInputFiles("C:/Users/DELL/Downloads/SDET_Latest_Resume.pdf")
    // await page.locator("#file-submit").click();

    //Add multiple files at time 
     await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
    // await page.locator('#filesToUpload').setInputFiles([
    //     "C:/Users/DELL/Downloads/SDET_Latest_Resume.pdf",
    //     "C:/Users/DELL/Downloads/error-context.md"
    // ])

    //Generate single Files at runtime and upload
    //     await page.locator('#filesToUpload').setInputFiles([{
    //             name:'resume.txt',
    //             mimeType:'text/plain',
    //             buffer:Buffer.from('Suraj Resume')
    //  }])

     ////Generate multiple  Files at runtime and upload

     await page.locator('#filesToUpload').setInputFiles([{
                name:'resume.txt',
                mimeType:'text/plain',
                buffer:Buffer.from('Suraj Resume')
     },
     {
                name:'automation.pdf',
                mimeType:'application/pdf',
                buffer:Buffer.from('Automation Resume')
     }])

})();