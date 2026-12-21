import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { SaucedemoItemPage } from './SaucedemoItemPage';
import { SaucedemoCartPage } from './SaucedemoCartPage';

export type SaucedemoSortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class SaucedemoItemsPage extends BasePage {
    private readonly itemsPageURL = '/inventory.html';
    private readonly itemTitle: Locator;
    private readonly itemPrice: Locator;
    private readonly inventoryItem: Locator;
    private readonly pageTitle: Locator;
    private readonly sortSelect: Locator;
    private readonly activeSortOption: Locator;
    private readonly cartBadge: Locator;
    private readonly cartLink: Locator;

    constructor(page: Page) {
        super(page);
        this.itemTitle = page.locator('[data-test="inventory-item-name"]');
        this.itemPrice = page.locator('[data-test="inventory-item-price"]');
        this.inventoryItem = page.locator('[data-test="inventory-item"]');
        this.pageTitle = page.locator('[data-test="title"]');
        this.sortSelect = page.locator('[data-test="product-sort-container"]');
        this.activeSortOption = page.locator('[data-test="active-option"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async open(): Promise<void> {
        await this.navigateTo(this.itemsPageURL);
    }

    async expectItemsPage(count: number): Promise<void> {
        await expect(this.itemTitle).toHaveCount(count);
    }

    async expectPageTitle(title: string): Promise<void> {
        await expect(this.pageTitle).toHaveText(title);
    }

    async openItem(itemName: string): Promise<SaucedemoItemPage> {
        const item = this.itemTitle.filter({ hasText: itemName });
        await item.click();
        return new SaucedemoItemPage(this.page);
    }

    async sortBy(option: SaucedemoSortOption): Promise<void> {
        await this.sortSelect.selectOption(option);
    }

    async expectActiveSort(label: string): Promise<void> {
        await expect(this.activeSortOption).toHaveText(label);
    }

    async expectFirstItem(name: string, price?: string): Promise<void> {
        await this.expectItemAt(this.inventoryItem.first(), name, price);
    }

    async expectLastItem(name: string, price?: string): Promise<void> {
        await this.expectItemAt(this.inventoryItem.last(), name, price);
    }

    async addItemToCart(itemName: string): Promise<void> {
        const item = this.inventoryItem.filter({
            has: this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName }),
        });
        await item.getByRole('button', { name: 'Add to cart' }).click();
        await expect(item.getByRole('button', { name: 'Remove' })).toBeVisible();
    }

    async expectCartCount(count: string): Promise<void> {
        await expect(this.cartBadge).toHaveText(count);
    }

    async openCart(): Promise<SaucedemoCartPage> {
        await this.cartLink.click();
        return new SaucedemoCartPage(this.page);
    }

    async getItemPrices(): Promise<number[]> {
        const texts = await this.itemPrice.allTextContents();
        return texts.map((text) => Number(text.replace('$', '').trim()));
    }

    private async expectItemAt(item: Locator, name: string, price?: string): Promise<void> {
        await expect(item.locator('[data-test="inventory-item-name"]')).toHaveText(name);
        if (price !== undefined) {
            await expect(item.locator('[data-test="inventory-item-price"]')).toHaveText(price);
        }
    }
}
