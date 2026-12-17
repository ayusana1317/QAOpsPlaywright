const {test, expect} = require('@playwright/test'); 

class OrdersReviewPage{ 

constructor(page)
{
    this.page = page; 
    this.countryInputField = page.locator("[placeholder*='Select Country']"); 
    this.countryDropdown = page.locator(".ta-results"); 
    this.selectedCountry = page.locator("[placeholder='Select Country']");
    this.email = page.locator(".user__name [type='text']"); 
    this.submitCartButton = page.locator(".action__submit"); 
    this.orderConfirmationText = page.locator(".hero-primary"); 
    this.orderId = page.locator(".em-spacer-1 .ng-star-inserted"); 
} 

async searchCountryAndSelect(countryCode, countryName)
{
    await this.countryInputField.pressSequentially(countryCode, {delay: 150}); 
    await this.countryDropdown.waitFor(); 
    const optionsCount = await this.countryDropdown.locator("button").count(); 
    for(let i=0 ; i<optionsCount ; ++i) 
     {
        const text = await this.countryDropdown.locator("button").nth(i).textContent();
        if( text.trim() === countryName)
        {
           await this.countryDropdown.locator("button").nth(i).click();
           break;
         }
   }
   await expect(this.selectedCountry).toHaveValue(countryName); 
}

async verifyEmailId(username)
{
    expect(this.email.first()).toHaveText(username); 
}

async submitAndGetOrder()
{
    await this.submitCartButton.click(); 
    await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. "); 
    return await this.orderId.textContent();
}

}

module.exports = {OrdersReviewPage};