import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPageMessagesPractice {
    static readonly INVALID_USERNAME = 'Your username is invalid!';
    static readonly INVALID_PASSWORD = 'Your password is invalid!';
    static readonly SUCCESS = 'Logged In Successfully';
}

export class LoginPagePractice extends BasePage {
    private readonly path = '/practice-test-login/';
    private readonly successURL = '/logged-in-successfully/';

    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly submitButton: Locator;
    private readonly successMessage: Locator;
    private readonly errorMessage: Locator;
    private readonly logoutButton: Locator;

    constructor(page: Page) {
        super(page)
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.submitButton = page.locator('#submit');
        this.successMessage = page.locator('.post-title');
        this.errorMessage = page.locator('#error');
        this.logoutButton = page.locator('a[href="https://practicetestautomation.com/practice-test-login/"]');
    }

    async open(): Promise<void> {
        await this.navigateTo(this.path);
    }

    async login( user: {username: string, password: string}): Promise<void> {
        await this.usernameInput.fill(user.username);
        await this.passwordInput.fill(user.password);
        await this.submitButton.click();
    }

    async expectLoginSuccess(text: string): Promise<void> {
        await expect(this.page).toHaveURL(`${this.successURL}`);
        await expect(this.successMessage).toContainText(text);
        await expect(this.logoutButton).toBeVisible();
    }

    async expectLoginError(text: string): Promise<void> {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(text);
    }

    async logout(): Promise<void> {
        await this.logoutButton.click();
    }

    async expectLoggedOut(): Promise<void> {
        await expect(this.page).toHaveURL(`${this.path}`);
    }
}



