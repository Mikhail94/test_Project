import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class SaucedemoItemPage extends BasePage {
    private readonly addCartButton: Locator;
    private readonly removeButton: Locator;
    private readonly addedItemBadge: Locator;

    constructor(page: Page) {
        super(page);
        this.addCartButton = page.locator('#add-to-cart');
        this.removeButton = page.locator('#remove');
        this.addedItemBadge = page.locator('.shopping_cart_badge');
    }

    async addItemToCart(): Promise<void>{
        await this.addCartButton.click();
        await expect(this.removeButton).toBeVisible();
        await expect(this.addedItemBadge).toBeVisible();
    }    

    async expectCartCount(count: string): Promise<void> {
        await expect(this.addedItemBadge).toHaveText(count);
    }
}