import { test as setup, expect, request as apiRequest } from '@playwright/test';
import { USER_BOOKINGONLINE_ADMIN } from '../../testData/users';
import { chromium } from '@playwright/test';

const adminAuthFile = '.auth/admin.json';

setup('authenticate as admin via API', async () => {
    // 1. логинимся через API — токен приходит в теле
    const context = await apiRequest.newContext({
        baseURL: 'https://automationintesting.online',
    });
    const response = await context.post('/api/auth/login', {
        data: { username: USER_BOOKINGONLINE_ADMIN.valid.username, 
                password: USER_BOOKINGONLINE_ADMIN.valid.password },
    });
    expect(response.ok()).toBe(true);

    const { token } = await response.json();
    expect(token).toBeTruthy();
    await context.dispose();

    // 2. открываем браузерный контекст и кладём токен как куку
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

    // 3. сохраняем state с этой кукой
    await browserContext.storageState({ path: adminAuthFile });
    await browser.close();
});