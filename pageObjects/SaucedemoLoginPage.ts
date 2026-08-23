import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class SaucedemoLoginPage extends BasePage {    

    private readonly successURL = '/inventory.html';

    private readonly usernameField: Locator;
    private readonly passwordField: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        super(page);
        this.usernameField = page.locator('#user-name');
        this.passwordField = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }

    async open(): Promise<void> {
        await this.navigateTo('/');
    }

    async login( user: {username:string, password: string} ): Promise<void> {        
        await this.usernameField.fill(user.username);
        await this.passwordField.fill(user.password);
        await this.loginButton.click();
    }

    async expectLoginSuccess(): Promise<void> {
        await expect(this.page).toHaveURL(this.successURL);
    }
}