import {test, expect} from'@playwright/test';
import {HomePage} from'../Pages/HomePage';

test.describe('Demo web Shop - Home Page',()=>{
    test('Verify Homepage Navigation', async({page})=>{
        const homePage = new HomePage(page);
        await homePage.navigateToHomePage();
        await expect(page).toHaveURL('./');
        await expect(homePage.loginLink).toBeVisible();
        await expect(homePage.registerLink).toBeVisible();
    })
})