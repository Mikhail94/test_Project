import { testApiFixtures as test} from '../../fixtures/fixtures';
import { expect } from '@playwright/test';
import { createRestfulBookerData, invalidID } from '../../testData/restfulBookerFactory';
import { bookingSchema } from '../../schemas/bookingSchema';

test.describe('Booking API', () => {
    test('GET /booking returns list of bookings', { tag: '@smoke'}, async ({ request }) => {
        const response = await request.get('/booking');

        expect(response.status()).toBe(200);

        const bookings = await response.json();
        expect(Array.isArray(bookings)).toBe(true);
        expect(bookings.length).toBeGreaterThan(0);
        expect(bookings[0]).toHaveProperty('bookingid');
    });

    test('GET /booking/:id returns booking details', { tag: '@smoke'}, async ({request}) => {   
        const listResponse = await request.get('/booking');
        const bookings = await listResponse.json()
        const bookingId = bookings[0].bookingid;

        const responseId = await request.get(`/booking/${bookingId}`);
        expect(responseId.ok()).toBeTruthy();
        const bookingItem = await responseId.json();
        expect(bookingItem).toHaveProperty('firstname');
        expect(bookingItem).toHaveProperty('lastname');
        expect(typeof bookingItem.totalprice).toBe('number');
    });

    test('GET /booking/:id returns booking details (Checks JSON Schema)', { tag: '@smoke'}, async ({request}) => {   
        const listResponse = await request.get('/booking');
        const bookings = await listResponse.json()
        const bookingId = bookings[0].bookingid;

        const responseId = await request.get(`/booking/${bookingId}`);
        const body = await responseId.json();
        const result = bookingSchema.safeParse(body)    
        
        if (!result.success) {
            console.log(JSON.stringify(result.error.issues, null, 2));
        }

        expect(result.success).toBe(true);
    });

    test('POST add booking', async ({request}) => {
        const response = await request.post('/booking', {
            data: {
                    firstname : "Jim",
                    lastname : "Brown",
                    totalprice : 111,
                    depositpaid : true,
                    bookingdates : {
                        checkin : "2018-01-01",
                        checkout : "2019-01-01",
                    },
                    additionalneeds : "Breakfast",
            }
        });

        expect(response.ok()).toBe(true);
        const bookingData = await response.json()
        const bookingId = bookingData.bookingid
        expect (typeof bookingId).toBe('number');
    });

    test('DELETE /booking removes a booking', async ({request, bookerAuthToken}) => {
        const createResponse = await request.post('/booking', {
            data: createRestfulBookerData(),
        });
        const bookingId = (await createResponse.json()).bookingid;
        const deleteResponse = await request.delete(`/booking/${bookingId}`, {
            headers: { Cookie: `token=${bookerAuthToken}` }
        }); 
        expect(deleteResponse.status()).toBe(201);
    });

    test('PUT /booking updates a booking', async ({request, bookerAuthToken}) => {
        const newData = {
                firstname : "James",
                lastname : "Brown",
                totalprice : 111,
                depositpaid : true,
                bookingdates : {
                    checkin : "2018-01-01",
                    checkout : "2019-01-01",
                },
                additionalneeds : "Breakfast"
            };   

        const createResponse = await request.post('/booking', {
            data: createRestfulBookerData(),
        })
        
        const bookingId = (await createResponse.json()).bookingid;
        
        const putResponse = await request.put(`/booking/${bookingId}`, {
            headers: { Cookie: `token=${bookerAuthToken}` },
            data: newData,
        });
        expect(putResponse.status()).toBe(200);
        const responseNewData = await putResponse.json();
        expect(responseNewData).toEqual(newData);
    });

    test('POST Auth with wrong credentials', async ({request}) => {
        const authResponse = await request.post('/auth', {
            data: { username : "wrong", password : "wrong"},
        });
        const body = await authResponse.json();
        expect(body).not.toHaveProperty('token');
    });

    test('DELETE forbidden without token', async({request}) => {
        const createResponse = await request.post('/booking', {
            data: createRestfulBookerData(),
        });
        const bookingId = (await createResponse.json()).bookingid;
        expect(bookingId).toBeDefined();
        const deleteResponse = await request.delete(`/booking/${bookingId}`); 
        expect(deleteResponse.status()).toBe(403);
    })

    test('DELETE unexisting item', async({request, bookerAuthToken}) => {
        const requestDelete = await request.delete(`/booking/${invalidID}`, {
            headers: { Cookie: `token=${bookerAuthToken}` }, 
        });
        const body = await requestDelete.text();
        expect(requestDelete.status()).toBe(405); // API gives 405 instead of 404 — known issue on the Restful-Booker.
    })
});


