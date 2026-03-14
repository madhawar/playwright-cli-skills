import { APIRequestContext, request } from '@playwright/test';
import { loadEnv } from '.';

export class ApiClient {
  private context: APIRequestContext;

  constructor(private baseURL: string, context: APIRequestContext) {
    this.context = context;
  }

  async init() {
    const env = loadEnv();
    this.context = await request.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json'      }
    });
  }

  async get(endpoint: string, options = {}) {
    return this.context.get(endpoint, options);
  }

  async post(endpoint: string, data = {}, options = {}) {
    return this.context.post(endpoint, { data, ...options });
  }

  async put(endpoint: string, data = {}, options = {}) {
    return this.context.put(endpoint, { data, ...options });
  }

  async delete(endpoint: string, options = {}) {
    return this.context.delete(endpoint, options);
  }
}
