const {test, expect} = require('@playwright/test'); 

test("@QW Security test request intercept", async({page})=>
{
   // browser send request -> mocking {} ->  API gives response -> response renders on browser 
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("ps@id.com");
    await page.locator("#userPassword").fill("AsdfvcxZ@123");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
 
    await page.locator("button[routerlink*='myorders']").click(); 

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", 
        route => route.continue({url : "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*"}) ); 
        
        await page.locator("button:has-text('View')").first().click();
        await expect(page.getByText("You are not authorize to view this order")).toBeVisible();

}); 