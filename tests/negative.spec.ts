import { test, expect } from '@playwright/test';
import { newBooking, updatedBooking } from '../src/Test_data/bookingData';
import { createBooking, getToken, authHeader } from '../src/Utils/helper';

test.describe('Negative scenarios', () => {
    test('non-existent booking id returns 404', async ({ request }) => {
        const response = await request.get('/booking/99999999');
        expect(response.status()).toBe(404);
        expect(await response.text()).toBe('Not Found');
    });

    test('non-numeric booking id returns 404', async ({ request }) => {
        const response = await request.get('/booking/abc');
        expect(response.status()).toBe(404);
        expect(await response.text()).toBe('Not Found');
    });

    test('create booking with missing fields fails', async ({ request }) => {
        const response = await request.post('/booking', {
            data: { firstname: 'Zoro' }, // everything else is missing
        });
        // This API returns 500 instead of 400 for missing fields
        expect(response.status()).toBe(500);
        expect(await response.text()).toBe('Internal Server Error');
    });

    test('update without a token is forbidden', async ({ request }) => {
        const id = await createBooking(request);
        const response = await request.put('/booking/' + id, { data: updatedBooking });
        expect(response.status()).toBe(403);
        expect(await response.text()).toBe('Forbidden');

        // Recheck
        const check = await request.get('/booking/' + id);
        expect(await check.json()).toEqual(newBooking);
    });

    test('update with an invalid token is forbidden', async ({ request }) => {
        const id = await createBooking(request);
        const response = await request.put('/booking/' + id, {
            data: updatedBooking,
            headers: { Cookie: 'token=invalid' },
        });
        expect(response.status()).toBe(403);
        expect(await response.text()).toBe('Forbidden');

        // Recheck
        const check = await request.get('/booking/' + id);
        expect(await check.json()).toEqual(newBooking);
    });

    test('delete without a token is forbidden', async ({ request }) => {
        const id = await createBooking(request);
        const response = await request.delete('/booking/' + id);
        expect(response.status()).toBe(403);
        expect(await response.text()).toBe('Forbidden');

        // Recheck
        const check = await request.get('/booking/' + id);
        expect(check.status()).toBe(200);
    });

    test('delete a non-existent booking returns 405', async ({ request }) => {
        const token = await getToken(request);
        const response = await request.delete('/booking/99999999', {
            headers: authHeader(token),
        });
        expect(response.status()).toBe(405);
        expect(await response.text()).toBe('Method Not Allowed');
    });
});