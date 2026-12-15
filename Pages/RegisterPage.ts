import {Page, Locator,expect} from '@playwright/test';
import {BasePage} from './BasePage';
export class RegisterPage extends BasePage{
    readonly page: Page;
    readonly firstnameinput: Locator;
    readonly lastnameinput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmpasswordInput: Locator;
    readonly registerButton: Locator;
    readonly verifyRegister: Locator;

    constructor(page:Page){
        super(page);
        this.page = page;
        this.firstnameinput = page.getByRole('textbox',{name:'First name'});
        this.lastnameinput = page.getByRole('textbox',{name: 'Last name'});
        this.emailInput = page.getByRole('textbox',{name:'Email'});
        this.passwordInput = page.getByRole('textbox',{name:'Password'}).first();
        this.confirmpasswordInput = page.getByRole('textbox',{name:'Confirm Password'}).first();
        this.registerButton = page.getByRole('button',{name:'Register'});
        this.verifyRegister = page.locator('.result');
    }   

    async navigateToHomePage(){
        await this.navigate('/');
    }
    async personalDetailsregister(firstName:string,lastName:string){
        await this.firstnameinput.fill(firstName);
        await this.lastnameinput.fill(lastName);
    }
    async enteremail(email:string){
        await this.emailInput.fill(email);
    }
    async enterpassword(password:string){
        await this.passwordInput.fill(password);
        
    }
    async enterconfirmpassword(password:string){
        await this.confirmpasswordInput.fill(password);
    }
     async clickregisterbtn(){
         await this.clickElement(this.registerButton);
     }
     async clickverifyRegister(){
        await expect(this.verifyRegister).toBeVisible();
        await expect(this.verifyRegister).toHaveText('Your registration completed');
     }

     }
