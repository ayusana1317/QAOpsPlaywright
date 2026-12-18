const {test, expect} = require('@playwright/test');

test('Verify the user registartion', async ({page}) => 
{  
   const cardTitles = page.locator(".card-body b"); 
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator("#userEmail").fill("anshika@gmail.com");
   await page.locator("[type='password']").fill("Iamking@000");
   await page.locator("[type='submit']").click(); 
 //  console.log(await cardTitles.first().textContent()); 
 //  await page.waitForLoadState('networkidle');
   await cardTitles.first().waitFor();
   const products = await cardTitles.allTextContents();
   console.log(products);

}); 

test('Verify order placement', async ({page}) => 
{
   const productCard = page.locator(".card-body"); 
   const productName = "ZARA COAT 3"; 
   const email = "anshika@gmail.com"; 
   const form = page.locator(".form__cc"); 
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator("#userEmail").fill(email);
   await page.locator("[type='password']").fill("Iamking@000");
   await page.locator("[type='submit']").click(); 
   await page.waitForLoadState('networkidle'); 
   await page.locator(".card-body b").first().waitFor();
   const totalProductsCount = await productCard.count();
   for(let i=0; i<=totalProductsCount ; ++i) 
  {
      if(await productCard.nth(i).locator("b").textContent() === productName)
      {
         await productCard.nth(i).locator("text=  Add To Cart").click(); 
         break;
      }
   } 
   await page.locator("[routerlink*='cart']").click(); 
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy(); 
   await page.locator("text=Checkout").click(); 
   await page.locator("[placeholder*='Select Country']").pressSequentially("ind", {delay: 150}); 
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor(); 
   const optionsCount = await dropdown.locator("button").count(); 
   for(let i=0 ; i<optionsCount ; ++i) 
   {
      const text = await dropdown.locator("button").nth(i).textContent();
      if( text === " India")
      {
        await dropdown.locator("button").nth(i).click();
        break;
      }
   }
   const countrySelected = await page.locator("[placeholder='Select Country']").inputValue();
   expect(countrySelected.trim()).toBe("India"); 
   expect(page.locator(".user__name [type='text']").first()).toHaveText(email); 
 //  await form.locator("input").nth(2).fill("123"); 
   
   await page.locator(".action__submit").click(); 
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. "); 
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent(); 
   console.log("order placed : " , orderId); 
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
   expect(orderId.includes(orderIdDetails)).toBeTruthy(); 

 //  await page.pause();  not required - some changes  

});

