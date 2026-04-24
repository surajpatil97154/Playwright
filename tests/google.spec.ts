import { test, expect } from '@playwright/test';

test("check page title", async ({page})=>{
    await page.goto("https://www.google.com")
    let title: String = await page.title();
    console.log("page title is :"+title);
    expect(title).toBe("test")
});