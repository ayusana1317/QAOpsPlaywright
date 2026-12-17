const {test, expect, request} = require('@playwright/test'); 

const loginPayload = {userEmail:"ps@id.com",userPassword:"AsdfvcxZ@123"}; 
const orderPayload = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
let token; 
let orderId; 

//Fixtures & Pageobject

test.beforeAll( async()=> 
{
//Login API 
   const apiContext = await request.newContext(); 
   const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
         {
            data: loginPayload
         }
    )
    expect(loginResponse.ok()).toBeTruthy(); 
    const loginResponseJson = await loginResponse.json(); 
    token = loginResponseJson.token; 
    console.log(token); 

 //Create Order API 

    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", 
        {
            data: orderPayload, 
            headers:{
                'Authorization': token, 
                'Content-Type': 'application/json',
            }
        }
    )
    expect(orderResponse.ok()).toBeTruthy(); 
    const orderResponseJson = await orderResponse.json(); 
    orderId = orderResponseJson.orders[0]; 
    console.log("order ID: ", orderId); 

});   

//create order is success

test('@API Place the order', async ({page}) => 
{    
   await page.addInitScript(value => { window.localStorage.setItem('token',value);}, token); 
  
   await page.goto("https://rahulshettyacademy.com/client/");
   await page.locator("button[routerlink*='myorders']").click(); 
   await page.locator("tbody").waitFor(); 
   const rows = page.locator("tbody tr"); 
   for(let i=0 ; i< await rows.count() ; ++i) 
   {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      console.log("rowOrderId", rowOrderId);
      if(orderId.includes(rowOrderId)) 
      {
         await rows.nth(i).locator("button").first().click(); 
         break; 
      }
   }
   const orderIdDetails = await page.locator(".col-text").first().textContent(); 
//   await page.pause(); 
   expect(orderId.includes(orderIdDetails)).toBeTruthy(); 

   //Verify if order created is showing in history page 
  // Precondition - create order 

});