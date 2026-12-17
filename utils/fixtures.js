const base = require('@playwright/test'); 
const {expect, request} = require('@playwright/test'); 

const loginPayload = {userEmail:"ps@id.com",userPassword:"AsdfvcxZ@123"}; 
const orderPayload = {orders:[{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

exports.customtest = base.test.extend({
        authenticatedPage: async({browser}, use)=> {
            const context = await browser.newContext(); 
            const page = await context.newPage(); 
            await page.goto("https://rahulshettyacademy.com/client");
            await page.locator("#userEmail").fill("ps@id.com");
            await page.locator("[type='password']").fill("AsdfvcxZ@123");
            await page.locator("[type='submit']").click(); 
            await page.waitForLoadState('networkidle'); 
            await use(page); 

            //tear down 
            await context.close(); 
        },

        createOrder: async({}, use)=> {
             //Login API 
                const apiContext = await request.newContext(); 
                const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
                      {
                         data: loginPayload
                      }
                 )
                 expect(loginResponse.ok()).toBeTruthy(); 
                 const loginResponseJson = await loginResponse.json(); 
                 const token = loginResponseJson.token; 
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
                 const orderId = orderResponseJson.orders[0];  
             //  await use(orderId);    
                 await use({token,orderId});     

          //tear down 
       //   await context.dispose(); 
        },

        testDatForOrder : {
             
            productName: 'ADIDAS ORIGINAL',
            userEmail: 'ps@id.com',
            userPassword: 'AsdfvcxZ@123'

        }
}); 