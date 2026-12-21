import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export type SaucedemoCheckoutInfo = {
    firstName: string;
    lastName: string;
    postalCode: string;
};

export class SaucedemoCheckoutStepOnePage extends BasePage {
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly postalCodeInput: Locator;
    private readonly continueButton: Locator;
    private readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async expectOpened(): Promise<void> {
        await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
        await expect(this.continueButton).toBeVisible();
    }

    async fillInfo(info: SaucedemoCheckoutInfo): Promise<void> {
        await this.firstNameInput.fill(info.firstName);
        await this.lastNameInput.fill(info.lastName);
        await this.postalCodeInput.fill(info.postalCode);
    }

    async continue(): Promise<void> {
        await this.continueButton.click();
    }

    async expectError(message: string): Promise<void> {
        await expect(this.errorMessage).toHaveText(message);
    }
}
