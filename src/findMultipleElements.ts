import { chromium } from "@playwright/test"


(async () =>{

   let browser =  await chromium.launch({headless:false, channel:'chrome'})

   let page = await browser.newPage();
   await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
   let linkTextList : string[] = await page.locator('.list-group-item').allInnerTexts();
   for(let ele of linkTextList){
       console.log(ele);
      if(ele==="Forgotten Password"){
         page.getByText('Forgotten Password' ,{exact:true}).first().click();
         break;
      }
   }

   let linkTextListEle  = await page.locator('.list-group-item').all();
   for(let ele of linkTextListEle){
      console.log(ele);
   }

   console.log("=======================");

   for(let i=0;i<linkTextList.length;i++){
      console.log(linkTextList[i]);  
    }

    console.log('=======================================================');


    //capture footer links
    let allFooterLinks = []  //empty array.
    let footerLnk = await page.locator('footer a').all();
    for(let lnk of footerLnk){
      // console.log(await lnk.innerText());
      // console.log(await lnk.getAttribute('href'));
      let text  = await lnk.innerText();
      allFooterLinks.push(text);

    }

    console.log(allFooterLinks.length);
    console.log(allFooterLinks);
})();