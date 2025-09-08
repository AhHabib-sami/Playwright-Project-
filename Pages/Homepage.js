const { expect } = require('@playwright/test');

// Your export is named 'homepage'
exports.homepage = class HomePage {
    constructor(page) {
        this.page = page;
        this.url = 'https://syftet.com/';
        this.title = 'Syftet Ltd | Software Company in Bangladesh.';

        // Locators
        this.serviceLink = page.locator("nav button:has-text('Services')");
        this.client = page.locator("nav button:has-text('Clients')");
        this.Portfolio = page.locator("//a[normalize-space()='Portfolio']");
        this.howWeWork = page.locator("//a[normalize-space()='How We Work']");
        this.events = page.locator("//a[normalize-space()='Events']");
        this.careers = page.locator("//a[normalize-space()='Careers']");
        this.aboutUs = page.locator("//button[normalize-space()='About Us']");
    }

    async goto() {
        await this.page.goto(this.url);
    }

    async hoverOnElement(elementLocator) {
        await elementLocator.hover();
    }
    
    async verifyHoverColorChange(elementLocator) {
        // Get color before hover
        const originalColor = await elementLocator.evaluate(element => window.getComputedStyle(element).color);

        console.log(`Original color for element: ${originalColor}`);
        await this.hoverOnElement(elementLocator);
        await this.page.waitForTimeout(100);

        const colorAfterHover = await elementLocator.evaluate(element => window.getComputedStyle(element).color);
        console.log(`Color after hover for element: ${colorAfterHover}`);

        expect(originalColor).not.toEqual(colorAfterHover);
    }




    

    
}