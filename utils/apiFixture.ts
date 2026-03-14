import { test as base } from '@playwright/test';
import { ApiClient } from './apiClient';
import { loadEnv } from '.';

const env = loadEnv();

export const test = base.extend<{ api: ApiClient }>({
  api: async ({ request }, use) => {
    const api = new ApiClient(env.BASE_URL_API, request);
    await api.init();
    await use(api);
  }
});

export const expect = test.expect;
