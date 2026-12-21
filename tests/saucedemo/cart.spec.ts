import { testMyFixtures as test } from '../../fixtures/fixtures';

test.describe('Cart', () => {
    test('TC-008: Cart page shows name, price and quantity of added items', async ({ saucedemoItemsPage, saucedemoCartPage }) => {
        await test.step('Precondition: cart is empty', async () => {
            await saucedemoCartPage.clear();
            await saucedemoItemsPage.open();
        });

        await test.step('Add Sauce Labs Backpack and Sauce Labs Bike Light to cart', async () => {
            await saucedemoItemsPage.addItemToCart('Sauce Labs Backpack');
            await saucedemoItemsPage.addItemToCart('Sauce Labs Bike Light');
            await saucedemoItemsPage.expectCartCount('2');
        });

        const cartPage = await test.step('Open cart', async () => {
            const cart = await saucedemoItemsPage.openCart();
            await cart.expectOpened();
            await cart.expectItemCount(2);
            return cart;
        });

        await test.step('Sauce Labs Backpack row', async () => {
            await cartPage.expectItem('Sauce Labs Backpack', '$29.99', '1');
        });

        await test.step('Sauce Labs Bike Light row', async () => {
            await cartPage.expectItem('Sauce Labs Bike Light', '$9.99', '1');
        });
    });
});
