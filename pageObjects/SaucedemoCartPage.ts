import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { SaucedemoCheckoutStepOnePage } from './SaucedemoCheckoutStepOnePage';

export class SaucedemoCartPage extends BasePage {
    private readonly cartPageURL = '/cart.html';
    private readonly cartList: Locator;
    private readonly cartItem: Locator;
    private readonly removeButtons: Locator;
    private readonly cartBadge: Locator;
    private readonly checkoutButton: Locator;

    constructor(page: Page) {
        super(page);
        this.cartList = page.locator('[data-test="cart-list"]');
        this.cartItem = page.locator('[data-test="inventory-item"]');
        this.removeButtons = this.cartItem.getByRole('button', { name: 'Remove' });
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async open(): Promise<void> {
        await this.navigateTo(this.cartPageURL);
    }

    async expectOpened(): Promise<void> {
        await expect(this.page).toHaveURL(/\/cart\.html$/);
    }

    async expectItemCount(count: number): Promise<void> {
        await expect(this.cartItem).toHaveCount(count);
    }

    async expectItem(name: string, price: string, quantity: string): Promise<void> {
        const row = this.cartItem.filter({
            has: this.page.locator('[data-test="inventory-item-name"]', { hasText: name }),
        });
        await expect(row).toHaveCount(1);
        await expect(row.locator('[data-test="inventory-item-name"]')).toHaveText(name);
        await expect(row.locator('[data-test="inventory-item-price"]')).toHaveText(price);
        await expect(row.locator('[data-test="item-quantity"]')).toHaveText(quantity);
    }

    async checkout(): Promise<SaucedemoCheckoutStepOnePage> {
        await this.checkoutButton.click();
        return new SaucedemoCheckoutStepOnePage(this.page);
    }

    /** Opens the cart and removes every item, so the test starts from an empty cart. */
    async clear(): Promise<void> {
        await this.open();
        await this.expectOpened();
        // Wait for the cart list to render before counting items (count() does not auto-wait).
        await expect(this.cartList).toBeVisible();
        const initialCount = await this.removeButtons.count();
        for (let remaining = initialCount; remaining > 0; remaining--) {
            await this.removeButtons.first().click();
            await expect(this.removeButtons).toHaveCount(remaining - 1);
        }
        await expect(this.cartItem).toHaveCount(0);
        await expect(this.cartBadge).toBeHidden();
    }
}
