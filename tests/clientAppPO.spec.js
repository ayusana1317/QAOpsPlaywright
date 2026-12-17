const {test, expect} = require('@playwright/test'); 
const {customtest} = require('../utils/test-base'); 

const {POManager} = require('../pageobjects/POManager'); 
// JSON -> string -> object 
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData'))); 

for(const data of dataset) 
{
test(`@Web Verify client app login ${data.productName}`, async ({page}) => 
{  
   const poManager = new POManager(page); 

   const loginPage = poManager.getLoginPage(); 
   await loginPage.goTo(); 
   await loginPage.validLogin(data.username, data.password); 
   
   const dashboardPage = poManager.getDashboardPage(); 
   await dashboardPage.searchProductAddCart(data.productName); 
   await dashboardPage.navigateToCart(); 

   const cartPage = poManager.getCartPage(); 
   cartPage.verifyProductIsDisplayed(data.productName); 
   cartPage.checkout(); 

   const ordersReviewPage = poManager.getOrdersReviewPage(); 
   await ordersReviewPage.searchCountryAndSelect("ind", "India"); 
   await ordersReviewPage.verifyEmailId(data.username); 
   const orderId = await ordersReviewPage.submitAndGetOrder(); 
   console.log("order placed : " , orderId);

   const ordersHistoryPage = poManager.getOrdersHistoryPage(); 
   await ordersHistoryPage.searchOrderAndSelect(orderId);  
   const orderIdDetails = await ordersHistoryPage.getOrderId(); 

   expect(orderId.includes(orderIdDetails)).toBeTruthy(); 

});
} 

customtest("Verify client app login", async ({page, testDataForOrder}) => 
{  
   const poManager = new POManager(page); 

   const loginPage = poManager.getLoginPage(); 
   await loginPage.goTo(); 
   await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);   
   const dashboardPage = poManager.getDashboardPage(); 
   await dashboardPage.searchProductAddCart(testDataForOrder.productName); 
   await dashboardPage.navigateToCart(); 
   const cartPage = poManager.getCartPage(); 
   cartPage.verifyProductIsDisplayed(testDataForOrder.productName); 
   cartPage.checkout(); 

});