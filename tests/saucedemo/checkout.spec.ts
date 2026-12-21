import { testMyFixtures as test } from '../../fixtures/fixtures';

test.describe('Checkout', () => {
    test('TC-010: Checkout without first name shows validation error', async ({ saucedemoItemsPage, saucedemoCartPage }) => {
        await test.step('Precondition: cart contains Sauce Labs Backpack', async () => {
            await saucedemoCartPage.clear();
            await saucedemoItemsPage.open();
            await saucedemoItemsPage.addItemToCart('Sauce Labs Backpack');
            await saucedemoItemsPage.expectCartCount('1');
        });

        const checkoutPage = await test.step('Open cart and click Checkout', async () => {
            const cart = await saucedemoItemsPage.openCart();
            await cart.expectOpened();
            await cart.expectItem('Sauce Labs Backpack', '$29.99', '1');
            const checkout = await cart.checkout();
            await checkout.expectOpened();
            return checkout;
        });

        await test.step('Leave First Name empty, fill other fields, click Continue', async () => {
            await checkoutPage.fillInfo({ firstName: '', lastName: 'Petrov', postalCode: '123456' });
            await checkoutPage.continue();
            await checkoutPage.expectError('Error: First Name is required');
        });

        await test.step('URL stays on checkout step one', async () => {
            await checkoutPage.expectOpened();
        });
    });
});
