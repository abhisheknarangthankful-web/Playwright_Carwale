import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { TestLogger } from './logger';

export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly logger: TestLogger,
  ) {}

  async get(path: string): Promise<APIResponse> {
    this.logger.info('Sending API GET request', { path });
    try {
      const response = await this.request.get(path);
      this.logger.info('API GET response received', { path, status: response.status() });
      return response;
    } catch (error) {
      this.logger.error('API GET request failed', error, { path });
      throw new Error(`API GET ${path} failed.`, { cause: error });
    }
  }

  async post(path: string, data: Record<string, unknown>): Promise<APIResponse> {
    this.logger.info('Sending API POST request', { path });
    try {
      const response = await this.request.post(path, { data });
      this.logger.info('API POST response received', { path, status: response.status() });
      return response;
    } catch (error) {
      this.logger.error('API POST request failed', error, { path });
      throw new Error(`API POST ${path} failed.`, { cause: error });
    }
  }
}
