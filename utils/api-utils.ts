import { APIRequestContext, APIResponse } from '@playwright/test';

/**
 * API Utilities
 * Helper functions for API testing
 */

export class ApiUtils {
  /**
   * Parse JSON response
   */
  static async parseJsonResponse<T>(response: APIResponse): Promise<T> {
    return (await response.json()) as T;
  }

  /**
   * Validate status code
   */
  static validateStatusCode(response: APIResponse, expectedStatus: number): void {
    if (response.status() !== expectedStatus) {
      throw new Error(
        `Expected status ${expectedStatus}, but got ${response.status()}: ${response.statusText()}`
      );
    }
  }

  /**
   * Check if response is successful (2xx)
   */
  static isSuccessful(response: APIResponse): boolean {
    const status = response.status();
    return status >= 200 && status < 300;
  }

  /**
   * Extract headers from response
   */
  static getHeaders(response: APIResponse): Record<string, string> {
    return response.headers();
  }

  /**
   * Get specific header value
   */
  static getHeader(response: APIResponse, headerName: string): string | null {
    const headers = response.headers();
    return headers[headerName.toLowerCase()] || null;
  }

  /**
   * Create authorization header
   */
  static createAuthHeader(token: string, type: 'Bearer' | 'Basic' = 'Bearer'): string {
    return `${type} ${token}`;
  }

  /**
   * Build query string from object
   */
  static buildQueryString(params: Record<string, string | number | boolean>): string {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      searchParams.append(key, String(value));
    });
    return searchParams.toString();
  }

  /**
   * Perform GET request with error handling
   */
  static async get(
    request: APIRequestContext,
    url: string,
    options?: { headers?: Record<string, string>; params?: Record<string, string> }
  ): Promise<APIResponse> {
    const queryString = options?.params ? `?${this.buildQueryString(options.params)}` : '';
    return await request.get(`${url}${queryString}`, {
      headers: options?.headers,
    });
  }

  /**
   * Perform POST request with error handling
   */
  static async post(
    request: APIRequestContext,
    url: string,
    data?: unknown,
    headers?: Record<string, string>
  ): Promise<APIResponse> {
    return await request.post(url, {
      data,
      headers,
    });
  }

  /**
   * Perform PUT request with error handling
   */
  static async put(
    request: APIRequestContext,
    url: string,
    data?: unknown,
    headers?: Record<string, string>
  ): Promise<APIResponse> {
    return await request.put(url, {
      data,
      headers,
    });
  }

  /**
   * Perform DELETE request with error handling
   */
  static async delete(
    request: APIRequestContext,
    url: string,
    headers?: Record<string, string>
  ): Promise<APIResponse> {
    return await request.delete(url, {
      headers,
    });
  }

  /**
   * Wait for response with retry
   */
  static async waitForResponse(
    request: APIRequestContext,
    url: string,
    maxRetries = 3,
    delay = 1000
  ): Promise<APIResponse> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await request.get(url);
        if (this.isSuccessful(response)) {
          return response;
        }
      } catch (error) {
        if (i === maxRetries - 1) throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
    throw new Error(`Failed to get successful response after ${maxRetries} retries`);
  }
}
