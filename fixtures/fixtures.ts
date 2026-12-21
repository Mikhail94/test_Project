import { test as base, expect } from '@playwright/test';
import { LoginPagePractice } from '../pageObjects/LoginPagePractice';
import { SaucedemoLoginPage } from '../pageObjects/SaucedemoLoginPage';
import { SaucedemoItemsPage } from '../pageObjects/SaucedemoItemsPage';
import { SaucedemoCartPage } from '../pageObjects/SaucedemoCartPage';
import { USERS_PRACTICE } from '../testData/users';
import { createBookingData } from '../testData/bookingOnlineFactory';

type MyFixtures = {
    loginPagePractice: LoginPagePractice;
    loggedInPagePractice: LoginPagePractice;
    saucedemoLoginPage: SaucedemoLoginPage;
    saucedemoItemsPage: SaucedemoItemsPage;
    saucedemoCartPage: SaucedemoCartPage;
}

type ApiFixtures = {
    createBookingOnline: ReturnType<typeof createBookingData>;
}

type WorkerFixtures = {
    bookerAuthToken: string;
}

export const testMyFixtures = base.extend<MyFixtures>({
    loginPagePractice: async ({ page }, use) => {
        const loginPage = new LoginPagePractice(page);
        await loginPage.open();
        await use(loginPage);
    },

    loggedInPagePractice: async ({ loginPagePractice }, use) => {
        await loginPagePractice.login(USERS_PRACTICE.valid);
        await use(loginPagePractice);
    },

    saucedemoLoginPage: async ({ page }, use) => {
        const saucedemoLoginPage = new SaucedemoLoginPage(page);
        await saucedemoLoginPage.open();
        await use(saucedemoLoginPage);
    },

    saucedemoItemsPage: async ({ page }, use) => {
        const saucedemoItemsPage = new SaucedemoItemsPage(page);
        await saucedemoItemsPage.open();
        await use(saucedemoItemsPage);
    },

    saucedemoCartPage: async ({ page }, use) => {
        await use(new SaucedemoCartPage(page));
    },
});

export const testApiFixtures = testMyFixtures.extend<ApiFixtures, WorkerFixtures>({
    bookerAuthToken: [
        async ({ playwright }, use) => {
            // Worker-scoped: token is fetched once per worker, not once per test.
            // Verified experimentally via workerIndex logging + --workers=1 run.
            const apiContext = await playwright.request.newContext({
                baseURL: 'https://restful-booker.herokuapp.com',
            });
            const response = await apiContext.post('/auth', {
                data: { username: 'admin', password: 'password123' },
            });
            const { token } = await response.json();
            await use(token);
            await apiContext.dispose();
        },
        { scope: 'worker' },
    ],

    createBookingOnline: async ({ request }, use) => {
        const uniqueName = `john${Date.now()}`;
        const data = createBookingData({
            firstname: uniqueName,
            lastname: `Dow${Date.now()}`,
        });
        const createResponse = await request.post('/api/booking', {
            data,
        });
        expect(createResponse.ok()).toBe(true);
        await use(data);

        const reservationsResponse = await request.get('/api/message');
        const reservationsBody = await reservationsResponse.json();
        const reservations = reservationsBody.messages;
        const reservation = reservations.find(
            (r: { name: string; id: number }) => r.name === `${data.firstname} ${data.lastname}`
        );

        if (!reservation) {
            console.log(`Didn't find reservation with name "${data.firstname} ${data.lastname}"`);
            return;
        }

        try {
            await request.delete(`/api/message/${reservation.id}`);
        } catch (error) {
            console.error(`Can't remove reservation with id: ${reservation.id}:`, error);
        }
    },
});