
import { HomePage } from '../Pages/HomePage';
import { RegisterPage } from '../Pages/RegisterPage';
import {userData} from '../Data/userData';
import {testDataGenerator} from '../utils/testDataGenerator';
import { LoginPage } from '../Pages/LoginPage';
import {test, expect } from '../fixtures/testFixtures';

test.describe('Register Functionality', () => {
  test.beforeAll(async()=>{
    console.log('starting the demo web shop test suit');
  })
  test.beforeEach(async({homePage,registerPage})=>{
    console.log("navigate to homepage");
    await homePage.navigateToHomePage();
    await homePage.clickRegister();
  })
  test('Verify Register Function from HomePage', async ({homePage, registerPage }) => {

    // const homePage = new HomePage(page);
    // const registerPage = new RegisterPage(page);
    // const loginPage = new LoginPage(page);
    const email = testDataGenerator.generateEmail();

    // await homePage.navigateToHomePage();
    // await homePage.clickRegister();

    
    await expect(registerPage.registerButton).toBeVisible();
    await registerPage.personalDetailsregister(userData.firstName,userData.lastName);
    await registerPage.enteremail(email);
    await registerPage.enterpassword(userData.password);
    await registerPage.enterconfirmpassword(userData.password);
    await registerPage.clickregisterbtn();
    await registerPage.pause();
    
    //Geeta Test for RegisterTest Branch GitHub Push


    // Verify successful registration
    await expect(registerPage.verifyRegister).toHaveText('Your registration completed');
    
  });
});