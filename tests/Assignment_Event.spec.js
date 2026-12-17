const {test, expect} = require('@playwright/test'); 

function futureDateValue() {
    const date = new Date();
    date.setDate(date.getDate() + 2);
    return date.toISOString().slice(0, 16);
}
 //Login
test.beforeEach( async({page}) =>
{
      await page.goto("https://eventhub.rahulshettyacademy.com"); 
      await page.getByPlaceholder("you@email.com").fill("ps@id.com"); 
      await page.getByLabel("Password").fill("AsdfvcxZ@123"); 
      await page.locator("#login-btn").click();  
      await page.locator("#event-card").first().waitFor(); 
}); 


test("new event creation", async({page}) => 
{
      const base_URL = "https://eventhub.rahulshettyacademy.com"; 
      const eventTitle = `Test Event ${Date.now()}`; 
      await page.goto(base_URL);
      await page.locator("div #nav-events").click(); 
      await expect(page.locator("div #event-card").first()).toBeVisible(); 

    //Create a new event
      await page.getByRole('button', {name : 'Add New Event'}).click(); 
      await page.getByPlaceholder("Event title").fill(eventTitle); 
      await page.getByPlaceholder("Describe the event…").fill("arijeet singh concert"); 
      await page.locator("#category").selectOption("Concert"); 
      await page.locator("#city").fill("delhi"); 
      await page.getByPlaceholder("Venue name & address").fill("near cannught place (CP)"); 
      await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill(futureDateValue()); 
      await page.getByLabel("Price ($)").fill("200.50"); 
      await page.getByLabel("Total Seats").fill("100"); 
      await page.locator("#add-event-btn").click(); 
      await expect(page.getByText("Event created!")).toBeVisible(); 

    //Find the event card and capture seats
      await page.locator("div #nav-events").click();
      await expect(page.locator("#event-card").filter({hasText : eventTitle})).toBeVisible(); 
      let seatsBeforeBooking = await page.locator("#event-card").filter({hasText: eventTitle}).locator("span.text-emerald-600").textContent(); 
      seatsBeforeBooking = Number(seatsBeforeBooking.split(" ")[0]); 

    //Start booking and Fill booking form 
      await page.locator("#event-card").filter({hasText : eventTitle}).locator("#book-now-btn").click(); 
      await expect(page.locator("div h1")).toContainText(eventTitle);  
      await expect(page.locator('#ticket-count')).toContainText("1"); 
      await page.getByLabel("Full Name").fill("manu"); 
      await page.getByPlaceholder("you@email.com").fill("test@gmail.com"); 
      await page.locator("#phone").fill("9973627186"); 
      await page.getByRole('button', {name:'Confirm Booking'}).click(); 

    //Verify booking confirmation
      await expect(page.locator(".booking-ref").first()).toBeVisible(); 
      let bookingRef = await page.locator(".booking-ref").textContent(); 
      bookingRef = bookingRef.trim(); 

    //Verify in My Bookings
      await page.getByText("View My Bookings").click(); 
      await expect(page).toHaveURL(`${base_URL}/bookings`); 
      const bookingCard = page.locator("#booking-card"); 
      await expect((bookingCard).first()).toBeVisible(); 
      await expect(bookingCard.filter({hasText : bookingRef})).toBeVisible();
      await expect(bookingCard.filter({hasText : bookingRef}).getByText(eventTitle)).toBeVisible(); 

    //Verify seat reduction 
      await page.goto(`${base_URL}/events`);
      await expect(page.locator("#event-card").first()).toBeVisible(); 
      await expect(page.locator("#event-card").filter({hasText : eventTitle})).toBeVisible(); 
      let seatsAfterBooking = await page.locator("#event-card").filter({hasText: eventTitle}).locator("span.text-emerald-600").textContent(); 
      seatsAfterBooking = Number(seatsAfterBooking.split(" ")[0]); 
      expect(seatsAfterBooking).toBe(seatsBeforeBooking-1);    

}); 