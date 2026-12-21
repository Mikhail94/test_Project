import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class SaucedemoLoginPage extends BasePage {
    private readonly successURL = '/inventory.html';
    private readonly loginURL = '/';

    private readonly usernameField: Locator;
    private readonly passwordField: Locator;
    private readonly loginButton: Locator;
    private readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.usernameField = page.locator('#user-name');
        this.passwordField = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async open(): Promise<void> {
        await this.navigateTo('/');
    }

    async login(user: { username: string; password: string }): Promise<void> {
        await this.usernameField.fill(user.username);
        await this.passwordField.fill(user.password);
        await this.loginButton.click();
    }

    async expectLoginFormVisible(): Promise<void> {
        await expect(this.usernameField).toBeVisible();
        await expect(this.passwordField).toBeVisible();
        await expect(this.loginButton).toBeVisible();
    }

    async expectLoginSuccess(): Promise<void> {
        await expect(this.page).toHaveURL(this.successURL);
    }

    async expectErrorMessage(text: string): Promise<void> {
        await expect(this.errorMessage).toHaveText(text);
    }

    async expectOnLoginPage(): Promise<void> {
        await expect(this.page).toHaveURL(this.loginURL);
        await this.expectLoginFormVisible();
    }
}