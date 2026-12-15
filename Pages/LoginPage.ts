import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly logOutButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);

        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Log in' });
        this.logOutButton = page.getByRole('link', { name: 'Log out' });
        this.errorMessage = page.locator('.validation-summary-errors');
    }

    async navigateToLoginPage() {
        await this.navigate('/login');
    }

    async clickLogin() {
        await this.clickElement(this.loginButton);
    }

    async clickLogOut() {
        await this.clickElement(this.logOutButton);
    }

    async login(email: string, password: string) {
        await this.enterText(this.emailInput, email);
        await this.enterText(this.passwordInput, password);
        await this.clickLogin();
    }
}