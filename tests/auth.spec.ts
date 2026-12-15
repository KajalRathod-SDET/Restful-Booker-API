import { test, expect } from '@playwright/test';
import { config } from '../src/config/config';

test.describe('Authentication', () => {
    test('valid credentials return a token', async ({ request }) => {
        const response = await request.post('/auth', {
            data: { username: config.username, password: config.password },
        });
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.token).toBeTruthy();
    });

    test('invalid credentials are rejected', async ({ request }) => {
        const response = await request.post('/auth', {
            data: { username: 'wrong', password: 'wrong' },
        });
        // This API returns 200 even for bad credentials, with a "reason" message
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.reason).toBe('Bad credentials');
        expect(body.token).toBeUndefined();
    });
});