const {test, expect} = require('@playwright/test');

test('client app login', async ({page}) => 
{
   const productCard = page.locator(".card-body"); 
   const productName = "ZARA COAT 3"; 
   const email = "anshika@gmail.com"; 
   const form = page.locator(".form__cc"); 
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
   await page.getByRole('button', {name: "login"}).click(); 
   await page.waitForLoadState('networkidle'); 
   await page.locator(".card-body b").first().waitFor();
   const totalProductsCount = await productCard.count();

   await page.locator(".card-body").filter({hasText: "ZARA COAT 3"}).getByRole('button', {name:" Add To Cart"}).click(); 
  
   await page.getByRole("listitem").getByRole('button', {name: "Cart "}).click(); 

   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible(); 

   await page.getByRole('button', {name:"Checkout"}).click(); 
   await page.getByPlaceholder("Select Country").pressSequentially("ind"); 
   await page.getByRole('button', {name: " India"}).nth(1).click(); 

   const countrySelected = await page.locator("[placeholder='Select Country']").inputValue();
   expect(countrySelected.trim()).toBe("India"); 
   await page.getByText("Place Order ").click(); 
   await expect(page.getByText(" Thankyou for the order. ")).toBeVisible(); 

   // const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent(); 
   // console.log("order placed : " , orderId); 

   // await page.getByRole("listitem").getByRole('button', {name:"  ORDERS"}).click(); 
   // await page.locator("tbody").waitFor(); 

   // const rows = page.locator("tbody tr"); 
   // for(let i=0 ; i< await rows.count() ; ++i) 
   // {
   //    const rowOrderId = await rows.nth(i).locator("th").textContent();
   //    console.log("rowOrderId", rowOrderId);
   //    if(orderId.includes(rowOrderId)) 
   //    {
   //       await rows.nth(i).locator("button").first().click(); 
   //       break; 
   //    }
   // }
   // const orderIdDetails = await page.locator(".col-text").first().textContent(); 
   // expect(orderId.includes(orderIdDetails)).toBeTruthy(); 

 //  await page.pause(); 

});

