import { testMyFixtures as test } from '../../fixtures/fixtures';
import { SaucedemoItemsPage } from '../../pageObjects/SaucedemoItemsPage';
import { USER_SAUCEDEMO } from '../../testData/users';

test.describe('Login', () => {
    // Clean browser context: the saucedemo project uses a logged-in storageState by default.
    test.use({ storageState: { cookies: [], origins: [] } });

    test('TC-002: Login with valid credentials opens products page', { tag: '@smoke' }, async ({ saucedemoLoginPage, page }) => {
        await saucedemoLoginPage.expectLoginFormVisible();

        await saucedemoLoginPage.login(USER_SAUCEDEMO.valid);
        await saucedemoLoginPage.expectLoginSuccess();

        const itemsPage = new SaucedemoItemsPage(page);
        await itemsPage.expectPageTitle('Products');
        await itemsPage.expectItemsPage(6);
    });

    test('TC-003: Locked out user sees error and stays on login page', async ({ saucedemoLoginPage }) => {
        await saucedemoLoginPage.expectLoginFormVisible();

        await saucedemoLoginPage.login(USER_SAUCEDEMO.lockedOut);
        await saucedemoLoginPage.expectErrorMessage('Epic sadface: Sorry, this user has been locked out.');

        // URL stays exactly '/', so the products page was not opened.
        await saucedemoLoginPage.expectOnLoginPage();
    });
});
