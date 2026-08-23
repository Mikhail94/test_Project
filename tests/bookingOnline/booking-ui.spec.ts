import { expect } from '@playwright/test';
import { testApiFixtures as test } from '../../fixtures/fixtures';

test.describe('booking apartments', () => {
    test('booking created via API appears in admin UI', async({ page, createBookingOnline }) => {
        await page.goto('/admin/message');
        await expect(page.getByText(`${createBookingOnline.firstname} ${createBookingOnline.lastname}`)).toBeVisible();
    });
});

test.describe('booking apartments — mocked', () => {
    test('shows mocked message in admin UI', async ({ page, createBookingOnline }) => {
        await page.route('**/api/message', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    messages: [
                        {
                            id: 1,
                            name: 'James Dean',
                            read: false,
                            subject: 'Booking enquiry',
                        },
                    ],
                }),
            });
        });

        await page.goto('/admin/message');
        await expect(page.getByText('James Dean')).toBeVisible();
    });
});

test.describe('Front Page visual tests', () => {
    test('header is visually stable', async ({ page }) => {
        await page.goto('/');

        const header = page.locator('nav.navbar');
        await header.waitFor({ state: 'visible' });

        await expect(header).toHaveScreenshot('front-page-header.png', {
            animations: 'disabled',
            maxDiffPixelRatio: 0.01,
        });
    });

    test('check availability block with masked dates', async ({ page }) => {
        await page.goto('/');

        const checkAvailabilityBlock = page.locator('.card.shadow.booking-card');

        await checkAvailabilityBlock.waitFor({ state: 'visible' });

        const checkInInput = page
            .locator('.col-md-6')
            .filter({ hasText: 'Check In' })
            .locator('input');
        await checkInInput.waitFor({ state: 'visible' });

        const checkOutInput = page
            .locator('.col-md-6')
            .filter({ hasText: 'Check Out' })
            .locator('input');
        await checkOutInput.waitFor({ state: 'visible' });        

        await expect(checkAvailabilityBlock).toHaveScreenshot('check-availability-block.png', {
            animations: 'disabled',
            maxDiffPixelRatio: 0.01,
            mask: [checkInInput, checkOutInput],
        });
    });    
});







