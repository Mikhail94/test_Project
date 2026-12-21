import { test as setup, expect, request as apiRequest } from '@playwright/test';
import { USER_BOOKINGONLINE_ADMIN } from '../../testData/users';
import { chromium } from '@playwright/test';

const adminAuthFile = '.auth/admin.json';

setup('authenticate as admin via API', async () => {
    // 1. Log in via API — token comes back in the response body
    const context = await apiRequest.newContext({
        baseURL: 'https://automationintesting.online',
    });
    const response = await context.post('/api/auth/login', {
        data: {
            username: USER_BOOKINGONLINE_ADMIN.valid.username,
            password: USER_BOOKINGONLINE_ADMIN.valid.password,
        },
    });
    expect(response.ok()).toBe(true);

    // The site now returns the token as a Set-Cookie header, not in the response body.
    const apiState = await context.storageState();
    const token = apiState.cookies.find((cookie) => cookie.name === 'token')?.value;
    expect(token).toBeTruthy();
    await context.dispose();

    // 2. Open a browser context and set the token as a cookie
    const browser = await chromium.launch();
    const browserContext = await browser.newContext();
    await browserContext.addCookies([
        {
            name: 'token',
            value: token,
            domain: 'automationintesting.online',
            path: '/',
        },
    ]);

    // 3. Save the storage state with this cookie
    await browserContext.storageState({ path: adminAuthFile });
    await browser.close();
});