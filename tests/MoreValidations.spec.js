const {test, expect} = require('@playwright/test')

test.describe.configure({mode:'parallel'}); 
// test.describe.configure({mode:'serial'}); 

test(" @Web Popup validations", async({page}) => 
{
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/"); 
//    await page.goto("https://www.google.com/"); 
//    await page.goBack(); 
//    await page.goForward(); 
   await expect(page.locator("#displayed-text")).toBeVisible(); 
   await page.locator("#hide-textbox").click(); 
   await expect(page.locator("#displayed-text")).toBeHidden(); 
   await page.locator("#alertbtn").click(); 
   page.on('dialog', dialog => dialog.accept());
//   page.on('dialog', dialog => dialog.dismiss()); 
   await page.locator("#confirmbtn").click(); 
   await page.locator("#mousehover").hover(); 

   const framesPage = page.frameLocator("#courses-iframe");
   await framesPage.locator("li a[href*= 'lifetime-access']:visible").click(); 
   const text = await framesPage.locator(".text h2").textContent();
   console.log(text.split(" ")[1]); 

//   await page.pause(); 

}); 

test("Screenshot & visual comparision", async({page}) => 
{
      await page.goto("https://rahulshettyacademy.com/AutomationPractice/"); 
      await expect(page.locator("#displayed-text")).toBeVisible(); 
      await page.locator("#hide-textbox").screenshot({path : 'partialscreenshot.png'}); 
      await page.locator("#hide-textbox").click();
      await page.screenshot({path : 'screenshot.png'}); 
      await expect(page.locator("#displayed-text")).toBeHidden(); 

}); 

//screenshot -> store -> screenshot 
test("visual comparision", async({page}) => 
{
      await page.goto("https://www.rediff.com/"); 
      expect(await page.screenshot()).toMatchSnapshot('landing.png'); 
      
}); 