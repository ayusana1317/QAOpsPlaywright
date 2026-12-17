const {customtest} = require('../utils/fixtures'); 
const fakePayLoadOrders = {data: [], message: "No Orders"}; 

customtest("Network response intercept", async({authenticatedPage})=>
{
   // browser send request -> API gives response -> mocking {} -> response renders on browser 
      await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
      async route => {
           const response = await route.fetch(); 
           await route.fulfill({response, json : fakePayLoadOrders});
      }); 
      
      await authenticatedPage.locator("button[routerlink*='myorders']").click(); 

      await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"); 
      console.log(await authenticatedPage.locator(".mt-4").textContent()); 

}); 