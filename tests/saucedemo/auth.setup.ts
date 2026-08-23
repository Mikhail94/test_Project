import { testMyFixtures as setup } from '../../fixtures/fixtures';
import { USER_SAUCEDEMO } from '../../testData/users';

const authFile = '.auth/user.json';

setup('authenticate', async ({ saucedemoLoginPage, page }) => { 
    await saucedemoLoginPage.login(USER_SAUCEDEMO.valid);
    await saucedemoLoginPage.expectLoginSuccess();
    await page.context().storageState({ path: authFile });
})