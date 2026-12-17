const {test, expect, request} = require('@playwright/test'); 
const { customtest } = require("../utils/fixtures.js");

//Fixtures & Pageobject

//create order is success
customtest('Place the order', async ({page, createOrder}) => 
{    
   await page.addInitScript(value => { window.localStorage.setItem('token',value);}, createOrder.token); 
  
   await page.goto("https://rahulshettyacademy.com/client/");
   await page.locator("button[routerlink*='myorders']").click(); 
   await page.locator("tbody").waitFor();  

   await page.locator("tbody tr").filter({hasText: createOrder.orderId}).getByRole("button",{name:"View"}).click(); 

   const orderIdDetails = await page.locator(".col-text").first().textContent(); 
//   await page.pause(); 
   expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy(); 

}); 