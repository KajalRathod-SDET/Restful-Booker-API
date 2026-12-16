import { APIRequestContext } from '@playwright/test';
import { config } from '../config/config';
import { newBooking } from '../Test_data/bookingData';

// Logs in and returns the token
export async function getToken(request: APIRequestContext) {
    const response = await request.post('/auth', {
        data: { username: config.username, password: config.password },
    });
    const body = await response.json();
    if (!body.token) {
        throw new Error('Login failed, no token returned');
    }
    return body.token;
}

// Creates a booking and returns its id
export async function createBooking(request: APIRequestContext) {
    const response = await request.post('/booking', { data: newBooking });
    if (response.status() !== 200) {
        throw new Error('Could not create booking, status ' + response.status());
    }
    const body = await response.json();
    return body.bookingid;
}

// Builds the header the API needs for update and delete
export function authHeader(token: string) {
    return { Cookie: 'token=' + token };
}