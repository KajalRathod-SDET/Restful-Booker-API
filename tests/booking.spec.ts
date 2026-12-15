import { test, expect } from '@playwright/test';
import { newBooking, updatedBooking } from '../src/Test_data/bookingData';
import { getToken } from '../src/Utils/helper';

test.describe('Booking CRUD flow', () => {
    // Tests run in order because each one needs the booking id from the first
    test.describe.configure({ mode: 'serial' });

    let bookingId: number;

    test('create a booking', async ({ request }) => {
        const response = await request.post('/booking', { data: newBooking });
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.bookingid).toBeGreaterThan(0);
        expect(body.booking).toEqual(newBooking);
        bookingId = body.bookingid; // taken from the response, never hard-coded
    });

    test('retrieve the booking', async ({ request }) => {
        const response = await request.get(`/booking/${bookingId}`);
        expect(response.status()).toBe(200);
        expect(await response.json()).toEqual(newBooking);
    });

    test('update the booking', async ({ request }) => {
        const token = await getToken(request);
        const response = await request.put(`/booking/${bookingId}`, {
            data: updatedBooking,
            headers: { Cookie: `token=${token}` },
        });
        expect(response.status()).toBe(200);
        expect(await response.json()).toEqual(updatedBooking);

        // Fetch again to prove the change was saved
        const check = await request.get(`/booking/${bookingId}`);
        expect(await check.json()).toEqual(updatedBooking);
    });

    test('delete the booking', async ({ request }) => {
        const token = await getToken(request);
        const response = await request.delete(`/booking/${bookingId}`, {
            headers: { Cookie: `token=${token}` },
        });
        // This API returns 201 for a successful delete
        expect(response.status()).toBe(201);

        const check = await request.get(`/booking/${bookingId}`);
        expect(check.status()).toBe(404);
    });
});