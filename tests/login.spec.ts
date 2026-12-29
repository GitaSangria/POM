import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../Pages/LoginPage';
// import { loginData } from '../Data/loginData';
//import {readFileSync} from 'fs';
import {  parse } from 'csv-parse/sync';
import { readFileSync } from 'node:fs' ;

//const loginData = JSON.parse(
   // readFileSync('Data/loginData1.json','utf-8')
//);

//read csv file
const csvData = readFileSync('data/loginData.csv','utf-8');

test.describe('Login Functionality', () => {
    for (const data of loginData){
        test (`Verify ${data.testName}`, async({page})=> {
            
        
    
    //  test('Verify successful login', async ({ page }) => {
        const homePage = new HomePage(page);
        const loginPage = new LoginPage(page);

        await homePage.navigateToHomePage();
        await homePage.clickLogin();
        // await loginPage.login(loginData.validUser.email, loginData.validUser.password);
await loginPage.login(data.email,data.password);
 if (data.expectedResult === 'Valid Login') {
                await expect(loginPage.logOutButton).toBeVisible();
                await loginPage.clickLogOut();
             } else {
                 await expect(loginPage.errorMessage).toBeVisible();
                 await expect(loginPage.errorMessage).toContainText('Login was unsuccessful');
            
             }      
     });
    }
})

        

    // test('Verify Invalid Login', async ({ page }) => {
    //     const loginPage = new LoginPage(page);

    //     await loginPage.navigateToLoginPage();
    //     await loginPage.login(loginData.invalidUser.email, loginData.invalidUser.password);

    //     await expect(loginPage.errorMessage).toBeVisible();
    //     await expect(loginPage.errorMessage).toContainText('Login was unsuccessful');
    // });
