const {test, expect} = require('@playwright/test');

test(' @Web Browser context Playwright Test', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator("#username");
    const password = page.locator("[type='password']"); 
    const signIn = page.locator("#signInBtn"); 
    const cardTitles = await page.locator(".card-body a");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title()); 
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signIn.click(); 
 //   console.log(await page.locator("[style*= 'block']").textContent());
 //   await expect(page.locator("[style*= 'block']")).toContainText("Incorrect");
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.last().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
}); 

test('UI controls', async ({page}) => 
{   
    const username = page.locator("#username");
    const password = page.locator("[type='password']");
    const documentLink = page.locator("a[href*='documents-request']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2"); 
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("Consultant");
    await page.locator("span.radiotextsty").last().click(); 
    await page.locator("#okayBtn").click();
    console.log(await page.locator("span.radiotextsty").last().isChecked());
// assertion 
    await expect( page.locator("span.radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy(); 
    await expect(documentLink).toHaveAttribute("class","blinkingText"); 
//  await page.pause(); 
});

test('child windows handling ', async ({browser}) => 
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const documentLink = page.locator("a[href*='documents-request']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),
    ])
    
    const text = await newPage.locator("p.red").textContent();
    console.log(text); 
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    console.log(domain);
    await page.locator("#username").fill(domain); 
    await page.pause();
    console.log(await page.locator("#username").inputValue());
 
});
