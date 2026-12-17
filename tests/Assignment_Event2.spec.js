const {test, expect} = require('@playwright/test'); 

test.beforeEach( async({page}) => 
{
      await page.goto("https://eventhub.rahulshettyacademy.com"); 
      await page.getByPlaceholder("you@email.com").fill("ps2@id.com"); 
      await page.getByLabel("Password").fill("AsdfvcxZ@123"); 
      await page.locator("#login-btn").click();  
      await page.locator("#event-card").first().waitFor(); 
}); 

test("single ticket booking", async({page}) =>
{
    const base_URL = "https://eventhub.rahulshettyacademy.com"; 
    await page.goto(`${base_URL}/events`);
    await page.getByTestId("event-card").first().getByTestId("book-now-btn").click(); 
    await page.getByLabel("Full Name").fill("manu"); 
    await page.getByPlaceholder("you@email.com").fill("test@gmail.com"); 
    await page.locator("#phone").fill("9973627186"); 
    await page.getByRole('button', {name:'Confirm Booking'}).click();

    await page.getByText("View My Bookings").click(); 
    await expect(page).toHaveURL(`${base_URL}/bookings`); 
    await page.getByRole('button', {name : 'View Details'}).first().click(); 
    await expect(page.getByText("Booking Information")).toBeVisible(); 
    const ref_id = await page.locator("span.text-indigo-600").textContent(); 
    const eventTitle = await page.locator("div h1").textContent(); 
    expect(ref_id.trim()[0]).toBe(eventTitle.trim()[0]); 

    await page.getByTestId("check-refund-btn").click(); 
    const refundSpinner = page.locator("#refund-spinner"); 
    await expect(refundSpinner).toBeVisible(); 
    await expect(refundSpinner).toBeHidden({timeout: 6000}); 
    const refundResult = page.locator("#refund-result"); 
    await expect(refundResult).toBeVisible(); 
    expect(refundResult).toContainText("Eligible for refund."); 
    expect(refundResult).toContainText(" Single-ticket bookings qualify for a full refund."); 
    
}); 

test("group ticket booking", async({page}) =>
{
    const base_URL = "https://eventhub.rahulshettyacademy.com"; 
    await page.goto(`${base_URL}/events`);
    await page.getByTestId("event-card").first().getByTestId("book-now-btn").click(); 
    await page.getByLabel("Full Name").fill("manu"); 
    await page.getByPlaceholder("you@email.com").fill("test@gmail.com"); 
    await page.locator("#phone").fill("9973627186"); 
    const qtyButton = page.locator(".gap-3 button").last(); 
    await expect(qtyButton).toBeEnabled(); 
    await qtyButton.click(); 
    await expect(qtyButton).toBeEnabled(); 
    await qtyButton.click(); 
    await page.getByRole('button', {name:'Confirm Booking'}).click();

    await page.getByText("View My Bookings").click(); 
    await expect(page).toHaveURL(`${base_URL}/bookings`); 
    await page.getByRole('button', {name : 'View Details'}).first().click(); 
    await expect(page.getByText("Booking Information")).toBeVisible(); 
    const ref_id = await page.locator("span.text-indigo-600").textContent(); 
    const eventTitle = await page.locator("div h1").textContent(); 
    expect(ref_id.trim()[0]).toBe(eventTitle.trim()[0]); 

    await page.getByTestId("check-refund-btn").click(); 
    const refundSpinner = page.locator("#refund-spinner"); 
    await expect(refundSpinner).toBeVisible(); 
    await expect(refundSpinner).toBeHidden({timeout: 6000}); 
    const refundResult = page.locator("#refund-result"); 
    await expect(refundResult).toBeVisible(); 
    expect(refundResult).toContainText("Not eligible for refund."); 
    expect(refundResult).toContainText(" Group bookings (3 tickets) are non-refundable."); 
    
}); 