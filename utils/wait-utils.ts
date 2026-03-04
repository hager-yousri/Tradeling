/* eslint-disable playwright/no-networkidle */
import { Page } from '@playwright/test';

/**
 * Wait Utilities
 * Helper functions for various wait operations
 */

export class WaitUtils {
  /**
   * Wait for page to be fully loaded
   */
  static async waitForPageLoad(page: Page): Promise<void> {
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('networkidle');
  }

  /**
   * Wait for element to be visible
   */
  static async waitForVisible(page: Page, selector: string, timeout = 30000): Promise<void> {
    await page.waitForSelector(selector, { state: 'visible', timeout });
  }

  /**
   * Wait for element to be hidden
   */
  static async waitForHidden(page: Page, selector: string, timeout = 30000): Promise<void> {
    await page.waitForSelector(selector, { state: 'hidden', timeout });
  }


  /**
   * Wait for API response
   */
  static async waitForResponse(
    page: Page,
    urlPattern: string | RegExp,
    timeout = 30000
  ): Promise<void> {
    await page.waitForResponse(
      (response) => {
        const url = response.url();
        return typeof urlPattern === 'string' ? url.includes(urlPattern) : urlPattern.test(url);
      },
      { timeout }
    );
  }
}
