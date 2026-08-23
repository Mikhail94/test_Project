import { testMyFixtures as test } from '../../fixtures/fixtures';

test.describe('Products Page', () => {
    test('show products page', async ({saucedemoItemsPage}) => {
        await saucedemoItemsPage.expectItemsPage(6);
        
    })
})

test.describe('Purchases', () => {
    test('Buy Sauce Labs Backpack', async ({saucedemoItemsPage}) => {
        const item = await saucedemoItemsPage.openItem('Sauce Labs Backpack');
        await item.addItemToCart();
        await item.expectCartCount('1');
    })
})