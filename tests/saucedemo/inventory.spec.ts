import { expect } from '@playwright/test';
import { testMyFixtures as test } from '../../fixtures/fixtures';

test.describe('Products Page', () => {
    test('show products page', async ({ saucedemoItemsPage }) => {
        await saucedemoItemsPage.expectItemsPage(6);
    });
});

test.describe('Purchases', () => {
    test('TC-001: Buy Sauce Labs Backpack adds item to cart', async ({ saucedemoItemsPage }) => {
        const item = await saucedemoItemsPage.openItem('Sauce Labs Backpack');
        await item.addItemToCart();
        await item.expectCartCount('1');
    });
});

test.describe('Sorting', () => {
    test('TC-006: Sort products by price from high to low', async ({ saucedemoItemsPage }) => {
        await test.step('Default sort is Name (A to Z)', async () => {
            await saucedemoItemsPage.expectActiveSort('Name (A to Z)');
            await saucedemoItemsPage.expectFirstItem('Sauce Labs Backpack');
        });

        await test.step('Select Price (high to low)', async () => {
            await saucedemoItemsPage.sortBy('hilo');
            await saucedemoItemsPage.expectActiveSort('Price (high to low)');
            await saucedemoItemsPage.expectFirstItem('Sauce Labs Fleece Jacket', '$49.99');
        });

        await test.step('Last item is the cheapest', async () => {
            await saucedemoItemsPage.expectLastItem('Sauce Labs Onesie', '$7.99');
        });

        await test.step('Prices are in descending order, item count unchanged', async () => {
            await saucedemoItemsPage.expectItemsPage(6);
            const prices = await saucedemoItemsPage.getItemPrices();
            expect(prices).toHaveLength(6);
            expect(prices).toEqual([...prices].sort((a, b) => b - a));
        });
    });
});
