import { chromium } from "@playwright/test"

(async ()=>{
    let browser = await chromium.launch({headless:false,channel:'chrome',args:['--start-maximized']})
    let page  = await browser.newPage({viewport:null})
    await page.goto('https://www.espncricinfo.com/series/ipl-2026-1510719/punjab-kings-vs-lucknow-super-giants-29th-match-1529272/full-scorecard');
    let txtallScore = await page.locator(`//span[text()='Punjab Kings']/following::table[1][contains(@class,'ci-scorecard-table')]//tr/td[3]`).allInnerTexts();
    console.log(txtallScore);
    let txtallScoreVal: number[] = [];

    for(let i=0;i<txtallScore.length-2;i++){
        txtallScoreVal.push(Number(txtallScore[i]));
    }
    console.log(txtallScoreVal);
    txtallScoreVal.sort();
    console.log("highest score is :" +txtallScoreVal[txtallScoreVal.length-1]);
    let highestScore = txtallScoreVal[txtallScoreVal.length-1]
    let highestScoreName = await page.locator(`//td[text()='${highestScore}']/../td[1]`).innerText();
    console.log(highestScoreName);

})();