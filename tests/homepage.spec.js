const{test, expect} = require('@playwright/test');
const HomePage = require('../Pages/Homepage')


test ('URL and Title Verification', async ({page}) => {
    const homepage = new HomePage.homepage(page);
    await homepage.goto();
    await expect(page).toHaveURL(homepage.url);
    await expect(page).toHaveTitle(homepage.title);       
});

test.describe('Homepage Navigation Hover Color Verification', () => {

   
    const locatorKeys = [
        'serviceLink',
        'client',
        'Portfolio',
        'howWeWork',
        'events',
        'careers',
        'aboutUs'
    ];

    
    locatorKeys.forEach(locatorKey => {
        
       
        test(`should change color on hover for the "${locatorKey}" element`, async ({ page }) => {
            
         
            const homepage = new HomePage.homepage(page);
            await homepage.goto();  
            const elementToTest = homepage[locatorKey];
            await homepage.verifyHoverColorChange(elementToTest);
        });
    });



});

    test('Verify Logo is Visible ', async ({ page }) => {
   
        
    const logo = page.locator("img[alt='Syftet Logo']");
    await expect(logo).toBeVisible();

    });
