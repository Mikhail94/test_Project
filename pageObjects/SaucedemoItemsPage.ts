import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { SaucedemoItemPage } from './SaucedemoItemPage';

export class SaucedemoItemsPage extends BasePage {    

    private readonly itemsPageURL = '/inventory.html';

    private readonly itemTitle: Locator;

    constructor(page: Page) {
        super(page);
        this.itemTitle = page.locator('[data-test="inventory-item-name"]');
    }

    async open(): Promise<void> {
        await this.navigateTo(this.itemsPageURL);
    }

    async expectItemsPage(count: number): Promise<void> {
        await expect(this.itemTitle).toHaveCount(count);
    }

    async openItem(itemName: string): Promise<SaucedemoItemPage> {
        const item = this.itemTitle.filter({ hasText: itemName });
        await item.click();
        return new SaucedemoItemPage(this.page);
    }
}