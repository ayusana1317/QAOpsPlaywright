const {test, expect} = require('@playwright/test');
 
test('Playwright special locators', async ({ page }) => 
{
   await page.goto("https://rahulshettyacademy.com/angularpractice/"); 
   await page.getByLabel("Check me out if you Love IceCreams!").click(); 
   await page.getByLabel("Employed").click(); 
   await page.getByLabel("Gender").selectOption("Female"); 
   await page.getByPlaceholder("Password").fill("abc123"); 
   await page.getByRole("button", {name: 'Submit'}).click(); 
 //  await page.getByText(" The Form has been submitted successfully!. ").isVisible(); 
 //  await expect(page.getByText(" The Form has been submitted successfully!. ")).toBeVisible(); 
 // 5 secs default timeout for expect assertions - {timeout : 10000} step level 
   await expect(page.getByText(" The Form has been submitted successfully!. ")).toBeVisible({timeout: 10000});
   await page.getByRole("link", {name: 'Shop'}).click(); 
   await page.locator(".card").filter({hasText: 'Nokia Edge'}).getByRole("button").click(); 

}); 


test('Playwright test level time out', async ({ page }) => 
{
   await page.goto("https://rahulshettyacademy.com/angularpractice/"); 
   await page.getByLabel("Check me out if you Love IceCreams!").click(); 
   await page.getByLabel("Employed").click(); 
   await page.getByLabel("Gender").selectOption("Female"); 
   await page.getByPlaceholder("Password").fill("abc123"); 
   await page.getByRole("button", {name: 'Submit'}).click(); 
   await expect(page.getByText(" The Form has been submitted successfully!. ")).toBeVisible(); 
   await page.getByRole("link", {name: 'Shop'}).click(); 
   
   await page.locator(".card").filter({hasText: 'Nokia Edge'}).getByRole("button").click(); 

}); 