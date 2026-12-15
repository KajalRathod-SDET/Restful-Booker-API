import { defineConfig } from '@playwright/test';
import { config } from './src/config/config';

export default defineConfig({
    testDir: './tests',
    timeout: 30000,
    use: {
        baseURL: config.baseURL,
        extraHTTPHeaders: { Accept: 'application/json' },
    },
});